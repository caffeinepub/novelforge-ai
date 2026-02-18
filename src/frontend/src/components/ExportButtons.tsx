import { Button } from './ui/button';
import { Download, FileText } from 'lucide-react';
import { exportToPDF, exportToEPUB } from '../utils/exportNovel';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export default function ExportButtons({
  content,
  title,
  iconOnly = false,
}: {
  content: string;
  title: string;
  iconOnly?: boolean;
}) {
  const handleExportPDF = async () => {
    try {
      await exportToPDF(content, title);
      toast.success('PDF downloaded successfully');
    } catch (error) {
      toast.error('Failed to export PDF');
      console.error(error);
    }
  };

  const handleExportEPUB = async () => {
    try {
      await exportToEPUB(content, title);
      toast.success('EPUB downloaded successfully');
    } catch (error) {
      toast.error('Failed to export EPUB');
      console.error(error);
    }
  };

  if (iconOnly) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={handleExportPDF}>
            <FileText className="h-4 w-4 mr-2" />
            Export as PDF
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleExportEPUB}>
            <FileText className="h-4 w-4 mr-2" />
            Export as EPUB
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={handleExportPDF}>
          <FileText className="h-4 w-4 mr-2" />
          Export as PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportEPUB}>
          <FileText className="h-4 w-4 mr-2" />
          Export as EPUB
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
