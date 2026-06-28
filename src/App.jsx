import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const App = () => {
  const boxRef = useRef([]);
  const containerRef = useRef(null);

  // Reset array before render
  boxRef.current = [];

  useGSAP(
    () => {
      gsap.to(boxRef.current, {
        x: 700,
        duration: 1,
        delay: 0.5,
        stagger: 0.2,
      });
    },
    {
      scope: containerRef,
    }
  );

  return (
    <div ref={containerRef}>
      <div
        ref={(el) => {
          if (el) boxRef.current.push(el);
        }}
        className="box"
      ></div>

      <div
        ref={(el) => {
          if (el) boxRef.current.push(el);
        }}
        className="box"
      ></div>

      <div
        ref={(el) => {
          if (el) boxRef.current.push(el);
        }}
        className="box"
      ></div>
    </div>
  );
};

export default App;