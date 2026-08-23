import type { Metadata } from "next";
import GalleryPage from "./GalleryPage";

export const metadata: Metadata = {
  title: "Gallery | TrueShine Mobile Detailing",
  description:
    "View our portfolio of premium mobile detailing work. Before & after transformations, ceramic coating, paint correction, and more.",
};

export default function Gallery() {
  return <GalleryPage />;
}
