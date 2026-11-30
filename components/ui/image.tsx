import * as React from "react";

export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fill?: boolean;
  priority?: boolean;
}

export const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt = "",
      fill,
      priority,
      className,
      style,
      loading,
      decoding = "async",
      ...props
    },
    ref
  ) => {
    const combinedClassName = [
      fill ? "absolute inset-0 h-full w-full" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const normalizedSrc =
      typeof src === "string" && src.startsWith("/") && !src.startsWith("//")
        ? `.${src}`
        : src;

    return (
      <img
        ref={ref}
        src={normalizedSrc}
        alt={alt}
        loading={priority ? "eager" : loading || "lazy"}
        decoding={decoding}
        className={combinedClassName}
        style={style}
        {...(priority ? { fetchPriority: "high" as const } : {})}
        {...props}
      />
    );
  }
);

Image.displayName = "Image";

export default Image;
