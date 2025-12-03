import Image from "next/image";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";

export default function Home() {
  return (
    <h1>
      Home
      <Button variant='outline'>Корзина</Button>
    </h1>
  );
}
