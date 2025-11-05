"use server";

export type CatImage = {
    id: string;
    url: string;
    breeds?: Array<{id: string; name: string; description?: string}>;
    width?: number;
    height?: number;
};

export async function searchCats(opts: {
    limit?: number;
    hasBreeds?: boolean;
    order?: "RANDOM" | "ASC"| "DESC";
    page?: number;
} = {}) : Promise<CatImage[]> {
    if (!process.env["CAT_API_KEY"]) {
        throw new Error("Server missing CAT_API_KEY");
    }


    const {
        limit = 6,
        hasBreeds = true,
        order = "RANDOM",
        page = 0,
    } = opts;

    const params = new URLSearchParams({
        limit: String(limit),
        has_breeds: hasBreeds ? "true" : "false",
        order,
        page: String(page),
    });

    const url = `https://api.thecatapi.com/v1/images/search?${params.toString()}`;

    const res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            "x-api-key": process.env.CAT_API_KEY,
        },
    });

    return (await res.json()) as CatImage[];
}
