"use client";
import { IoCalculatorOutline } from "react-icons/io5";
import { SimpleWidget } from "./SimpleWidget";
import { useAppSelector } from "../store";


export default function WidgetsGrid() {

    const isCart = useAppSelector(state => state.counter.count);
    return (
        <div className="flex flex-wrap p-2 items-center justify-center">
            <SimpleWidget
                title={isCart.toString()}
                subtitle="Subtitulo"
                icon={<IoCalculatorOutline size={50} className="text-green-400" />}
                label="Label"
                href={'/dashboard/counter'}
            />
        </div>
    )
}
