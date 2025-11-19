import React from 'react';

function ButtonProps(props) {
  const style = {
    padding: "5px 10px",
    color: props.color,
    border: `solid 2px ${props.color}`,
    backgroundColor: 'white', 
  };

  return <button style={style} onClick={props.onClick}>{props.nama}</button>;
}

export default ButtonProps;
