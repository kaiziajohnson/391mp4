import CatSearchClient from "@/components/CatSearch";

export default function Home() {
    return (
        <main className="flex flex-col items-center gap-6 p-6">
            <CatSearchClient />
        </main>
    );
}
