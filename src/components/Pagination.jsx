import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  const pages = [...Array(totalPages)].map((_, index) => index + 1);

  return (
    <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">
      {/* Previous */}
      <Button
        variant="outline"
        size="icon"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {/* Page Numbers */}
      {pages.map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "default" : "outline"}
          onClick={() => onPageChange(page)}
        >
          {page}
        </Button>
      ))}

      {/* Next */}
      <Button
        variant="outline"
        size="icon"
        disabled={currentPage === totalPages} //button disable
        onClick={() => onPageChange(currentPage + 1)} // can't go front
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}