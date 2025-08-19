import React from "react";
import Cart from "./Cart";

function Main() {
    return (
        <div style={{
            backgroundColor: '#FFE4E1',
            flex: '3',
            display: 'flex',
            flexWrap: "wrap",
            padding: '10px',
            gap: '35px',
            justifyContent: 'center',
        }}>
            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>

            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>

            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>

            <Cart/>
            <Cart/>
            <Cart/>
            <Cart/>
        </div>
    )
}
export default Main;