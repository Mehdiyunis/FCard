import { supabase } from "@/lib/supabase";

export default async function Cards() {

    const { data: cards, error } = await supabase.from("flashcards").select("*");
    if (error) return <p>Xəta baş verdi!</p>;

    return (
        <div>
            {cards?.map((card) => (
                <div key={card.id}>
                    <div>{card.front}</div>
                    <div>{card.back}</div>
                </div>
            ))}
        </div>
    );
}
