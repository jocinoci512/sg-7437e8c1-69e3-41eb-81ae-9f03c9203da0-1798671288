import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface ImageWithShimmerProps extends ImageProps {
  shimmerClassName?: string;
}

export function ImageWithShimmer({ className, shimmerClassName, alt, onLoad, ...props }: ImageWithShimmerProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:1000px_100%] animate-shimmer",
            shimmerClassName
          )}
        />
      )}
      <Image
        alt={alt}
        className={cn(className, isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-500")}
        onLoad={(event) => {
          setIsLoading(false);
          onLoad?.(event);
        }}
        {...props}
      />
    </>
  );
}