// app/(frontend)/[...slug]/page.tsx
import { notFound } from "next/navigation";

export default function CatchAll() {
  notFound();
}