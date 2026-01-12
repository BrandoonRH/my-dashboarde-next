import { SimpleWidget } from "@/app/src/components/SimpleWidget";
import WidgetsGrid from "@/app/src/components/WidgetsGrid";


export default function MainPage() {
  return (
    <div className="text-black p-3">
      <h1 className="mt-2 text-3xl ">Dashboard</h1>

     <WidgetsGrid />
    </div>
  )
}
