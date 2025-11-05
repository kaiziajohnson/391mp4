"use client";

import styled from 'styled-components';

const Pagewrapper = styled.div `

    background-color: darkmagenta;
    height: 100vh;
    width: 100vw;
    text-align: center;
    font-size: 20px;
    @media screen and (max-width: 1000px) {
        font-size: 18px;
    }
`;

export default function AboutPage() {
    return(

        <Pagewrapper>

            <h1> This is my CS391 MP4</h1>
            <br></br>
            <p> When you go to the Get Cats! page, each time you press the magical button you get to learn about 6 new cats!</p>

        </Pagewrapper>

    );
}