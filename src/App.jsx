function App() {

  return (
  <div className="container mx-auto relative">
    <div className="backdrop-blur-3xl">
      <h1 className="text-5xl font-bold text-orange-400 text-center mt-32 rounded">Hello World</h1>
      <button className="bg-blue-500 hover:bg-orange-400 text-white p-2 mt-10 mx-auto block rounded-lg border border-white/50 border-solid transition-colors ease-in-out duration-300">clicke me</button>
      <div className="flex items-center gap-x-3">
        <div className="bg-blue-400 mt-5 w-24 h-22">Width and Height</div>
        <div className="bg-blue-400 mt-5 w-24 h-22">Width and Height</div>
      </div>
      <div className="mt-40 grid grid-cols-2 gap-5">
        <div className="bg-orange-400 mt-5 w-24 h-20"></div>
        <div className="bg-orange-400 mt-5 w-24 h-20"></div>
      </div>
    </div>

    <div className="backdrop-blur-3xl fixed inset-0 w-full h-full justify-center items-center flex">
      <div className="bg-white/80 rounded w-1/2 absolute top-20 left-20">
        <h1>Modal window</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
     </div>
    </div>
    
  </div>
  )
}

export default App
