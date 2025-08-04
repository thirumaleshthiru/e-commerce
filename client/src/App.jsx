 import CustomNavbar from "./components/CustomNavbar"
 import RouteX from "./utils/RouteX"
 function App() {
  return (
    
    <div className="flex flex-col">
      <CustomNavbar />
      <div className="mt-15">
        <RouteX />
      </div>
    </div>
  )
}

export default App
