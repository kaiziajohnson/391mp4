"use client";

import { useState } from "react";
import styled from "styled-components";
import type { CatImage } from "@/lib/fetchCats";
import { searchCats } from "@/lib/fetchCats";

/* styled components */

const Container = styled.div`
    width: 100%;
    padding: 2%;
    border-radius: 15px;
    background-color: darkmagenta;
    margin: 0 auto;
`;

const Form = styled.form`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2%;
`;

const Button = styled.button<{ disabled?: boolean }>`
    padding: 2% 2%;
    border-radius: 10%;
    background: deeppink;
    color: white;
    font-weight: bold;
    transition: opacity 0.15s;
    
`;

const ErrorText = styled.p`
    margin-top: 3%;
    color: red;
`;

const Grid = styled.div`
    margin-top: 2%;
    display: grid;
    gap: 2%;
    grid-template-columns: 1fr 1fr;

    @media screen and (max-width: 1000px) {
        flex-direction: column;   
    }
`;

const Card = styled.figure`
    background: white;
    border: 1px solid white;
    border-radius: 5%;
    overflow: hidden;
`;

const Img = styled.img`
    width: 100%;
    height: 50%;
    object-fit: cover;
    display: block;
`;

const Caption = styled.figcaption`
    padding: 3%;
    font-size: 13px;
`;
const CaptionTitle = styled.strong`
    display: block; 
    color: deeppink;
    font-size: 20px;

    @media screen and (max-width: 1000px) {
        font-size:18px;
    }
`;
const CaptionDesc = styled.span`
    display: block;
    color: black;
    margin-top: 1%;
    font-size: 20px;

    @media screen and (max-width: 1000px) {
        font-size: 13px;
    }
`;

/* components */


export default function CatSearchClient() {
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<CatImage[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setImages(null);
        try {
            //fixed to 6 cats
            const data = await searchCats({ limit: 6, hasBreeds: true, order: "RANDOM", page: 0 });
            setImages(data);
        } catch (err: any) {
            setError(err?.message ?? "Request failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container>
            <Form onSubmit={onSubmit}>
                <Button disabled={loading}>
                    {loading ? "Loading…" : "Get Cats"}
                </Button>
            </Form>

            {error && <ErrorText>{error}</ErrorText>}

            {images && (
                <Grid>
                    {images.map((img) => (
                        <Card key={img.id}>

                            <Img src={img.url} alt="cat" />
                            {img.breeds?.[0] && (
                                <Caption>
                                    <CaptionTitle>{img.breeds[0].name}</CaptionTitle>
                                    {img.breeds[0].description && (
                                        <CaptionDesc>{img.breeds[0].description}</CaptionDesc>
                                    )}
                                </Caption>
                            )}
                        </Card>
                    ))}
                </Grid>
            )}
        </Container>
    );
}