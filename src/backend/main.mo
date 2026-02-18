import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Nat "mo:core/Nat";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Novel Types
  type NovelId = Nat;

  type Novel = {
    id : NovelId;
    title : Text;
    content : Text;
    summary : Text;
    author : Principal;
  };

  module Novel {
    public func compare(novel1 : Novel, novel2 : Novel) : Order.Order {
      switch (Nat.compare(novel1.id, novel2.id)) {
        case (#equal) { Text.compare(novel1.title, novel2.title) };
        case (order) { order };
      };
    };
  };

  // Novel storage: maps novel ID to novel
  let novelStore = Map.empty<NovelId, Novel>();
  // Index: maps author to their novel IDs
  let authorNovels = Map.empty<Principal, [NovelId]>();
  var nextNovelId : NovelId = 0;

  public shared ({ caller }) func saveNovel(title : Text, content : Text, summary : Text) : async NovelId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save novels");
    };

    let novelId = nextNovelId;
    nextNovelId += 1;

    let novel : Novel = {
      id = novelId;
      title;
      content;
      summary;
      author = caller;
    };

    novelStore.add(novelId, novel);

    // Update author index
    let existingNovels = switch (authorNovels.get(caller)) {
      case (?novels) { novels };
      case (null) { [] };
    };
    authorNovels.add(caller, existingNovels.concat([novelId]));

    novelId;
  };

  public query ({ caller }) func getNovel(novelId : NovelId) : async ?Novel {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view novels");
    };

    switch (novelStore.get(novelId)) {
      case (?novel) {
        // Users can view their own novels or if they're admin
        if (novel.author == caller or AccessControl.isAdmin(accessControlState, caller)) {
          ?novel;
        } else {
          Runtime.trap("Unauthorized: Can only view your own novels");
        };
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getMyNovels() : async [Novel] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view novels");
    };

    switch (authorNovels.get(caller)) {
      case (?novelIds) {
        let potentialNovels = novelIds.map(
          func(id) { novelStore.get(id) }
        );
        potentialNovels.filterMap(
          func(maybeNovel) {
            maybeNovel;
          }
        );
      };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func deleteNovel(novelId : NovelId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete novels");
    };

    switch (novelStore.get(novelId)) {
      case (?novel) {
        // Only the author can delete their own novel
        if (novel.author != caller) {
          Runtime.trap("Unauthorized: Can only delete your own novels");
        };

        novelStore.remove(novelId);

        // Update author index
        switch (authorNovels.get(caller)) {
          case (?novelIds) {
            let updatedIds = novelIds.filter(func(id) { id != novelId });
            authorNovels.add(caller, updatedIds);
          };
          case (null) {};
        };
      };
      case (null) {
        Runtime.trap("Novel not found");
      };
    };
  };

  public query ({ caller }) func getAllNovels() : async [Novel] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all novels");
    };
    novelStore.values().toArray().sort();
  };
};
