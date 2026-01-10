import { SimpleWidget } from "@/app/src/components/SimpleWidget";


export default function MainPage() {
  return (
    <div className="text-black p-3">
      <h1 className="mt-2 text-3xl ">Dashboard</h1>

      <div className="flex flex-wrap p-2 items-center justify-center">
        <SimpleWidget />
        <SimpleWidget />

        <SimpleWidget />
        <SimpleWidget />
        <SimpleWidget />
        <SimpleWidget />
        <SimpleWidget />
        <SimpleWidget />

      </div>
    </div>
  )
}
