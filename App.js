{/* <div id="parent">
    <div id="child">
        <h1>hi this is react</h1>
        <h2>this is h2 tag</h2>
    </div>
    <div id="child">
        <h1>hi this is react</h1>
        <h2>this is h2 tag</h2>
    </div>
</div> */}
import React from 'react';
import ReactDOM from 'react-dom/client';
const parent=React.createElement("div",{id:"parent"},
    [React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"this is the h1 tag"),
         React.createElement("h2",{},"this is the h2 tag")
        ]
    ),
    React.createElement("div",{id:"child"},
        [React.createElement("h1",{},"this is the h1 tag"),
         React.createElement("h2",{},"this is the h2 tag")
        ]
    )
] 
)

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);