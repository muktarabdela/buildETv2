import { ThemeToggle } from "@/components/theme-toggle";
import Image from "next/image";

export default function Home() {
    return (
        <div>
            <ThemeToggle />
            <h1 className="text-3xl font-bold" >Home</h1>
        </div>
    );
}
