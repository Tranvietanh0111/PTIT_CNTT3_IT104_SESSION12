import React from 'react'

interface BoxProps {
    color: string;
}

function Box({color}: BoxProps) {
    return (
        <div style={{textAlign: 'center'}}>
            <div style={{
                width: '200px',
                height: '200px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'white',
                fontWeight: 'bold',
                marginBottom: '20px',
                backgroundColor: color,
            }}
            >
                Box
            </div>
            <button>{color}</button>
        </div>
    )
}

export default function ColorBox() {
    let colors = ["Red", "Blue", "Green"];
  return (
    <div style={{ display: 'flex', gap: '25px', justifyContent: 'center', flexDirection: 'row'}}>
        {colors.map(item => (
            <Box key={item} color={item} />
        ))}
    </div>
  )
}
