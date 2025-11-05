import Link from "next/link"




export default function Header() {
    const linkStyling = "p-1 m-2 text-xl hover:underline ;"
    return (

        <nav>

            <ul>
                <li>
                    <Link href={`/about`} className = {linkStyling}>About My MP-4</Link>

                </li>
                <Link href={`/cats`} className = {linkStyling}>Get Cats!</Link>
            </ul>

        </nav>


    );
}