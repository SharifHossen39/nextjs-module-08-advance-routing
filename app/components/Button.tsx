"use client"
import { useRouter } from "next/navigation"

export default function Button({ children }) {
    const router = useRouter();
    const handleClick = () => {
        router.push("/analytics");
    }
    return (
        <button className="bg-blue-500 text-white rounded px-4 py-2 mt-6" onClick={ handleClick }>{ children }</button>
    )
}