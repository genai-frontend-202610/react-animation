import { Canvas } from "@react-three/fiber"

function Shape(){
    return(
        <mesh>
            <torusKnotGeometry args={[1,0.35,128,32]}/>
        </mesh>
    )
}

const SpinShape = () => {
  return (
    <section className="spin">

    </section>
  )
}

export default SpinShape