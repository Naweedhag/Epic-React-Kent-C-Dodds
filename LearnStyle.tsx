import * as React from "react";
import { createRoot } from "react-dom/client";

function Box({ style = {}, className, ...props } : React.ComponentProps<"div">) {
  return <div className={`box ${className}`.trim()} style={{...style}} {...props} />;
}

const Box1 = (

  <Box
    className="small"
    style={{ backgroundColor: "lightblue", fontStyle: "italic" }}
  >
    The Small Box 

  </Box>
);

const Box2 = (
  <div className="big" style={{ backgroundColor: "pink", fontStyle: "italic" }}>
    The Medium Box
  </div>
);

const Box3 = (
  <div
    className="large"
    style={{ backgroundColor: "orange", fontStyle: "italic" }}
  >
    The Large Box{" "}
  </div>
);


function App() {
  return (

    <div>
      {Box1}
      {Box2}
      {Box3}
    </div>
    
  );
}


function MySpan(props: React.ComponentProps<"span">) {
  return <span {...props} />;
}


const rootEl = document.createElement("div");
document.body.append(rootEl);
createRoot(rootEl).render(<App />);
