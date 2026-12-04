// import Modal from "./Modal"
// import ResourceCard from "./Resources"
// import type { Resource } from "./types"
// import { useState } from "react"

// const RESOURCES: Resource[] = [
//   {
//     id: "res-1",
//     title: "Props & Children Guide",
//     category: "React Basics",
//     description: "Learn how to pass data down, pass callbacks up, and compose UI with children.",
//     isAvailable: true,
//   },
//   {
//     id: "res-2",
//     title: "TypeScript Props Cheatsheet",
//     category: "TypeScript",
//     description: "Clear patterns for interfaces, optional fields, default values, and event types.",
//     isAvailable: true,
//   },
//   {
//     id: "res-3",
//     title: "useEffect Cleanup Deep Dive",
//     category: "Hooks",
//     description: "Understand effect dependencies, timers, and preventing stale state updates.",
//     isAvailable: false,
//   },
//   {
//     id: "res-4",
//     title: "Tailwind Layout Patterns",
//     category: "Styling",
//     description: "Build clean grids, cards, and responsive spacing without writing custom CSS.",
//     isAvailable: true,
//   },
// ];
// function Lab2() {
//   const [selectedResourceId, setSelectedResourceId] = useState<string | null>(null)
//   const selectedResource = RESOURCES.find((item) => item.id === selectedResourceId) ?? null
//   return (
//     <div>
//       <div className="min-h-screen bg-cyan-300 rounded-lg p-6 text-slate-900">
//       <div className="mx-auto max-w-4xl">
//         <h1 className="mb-6 text-2xl font-bold">Lab 2: Resource Cards & Modal</h1>

//         <div className="grid gap-4 sm:grid-cols-2">
//           {RESOURCES.map((resource) => (
//             <ResourceCard
//               key={resource.id}
//               id={resource.id}
//               title={resource.title}
//               category={resource.category}
//               isAvailable={resource.isAvailable}
//               onInspect={(id) => setSelectedResourceId(id)}
//             />
//           ))}
//         </div>

//         <Modal
//           isOpen={selectedResource !== null}
//           title={selectedResource?.title ?? ""}
//           onClose={() => setSelectedResourceId(null)}
//         >
//           {selectedResource && (
//             <>
//               <p className="font-semibold text-slate-900">
//                 Category: {selectedResource.category}
//               </p>
//               <p>{selectedResource.description}</p>
//             </>
//           )}
//         </Modal>
//       </div>
//     </div>
//     </div>
//   )
// }

// export default Lab2