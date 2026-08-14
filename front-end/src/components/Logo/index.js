import React from "react";
import { Logo } from "./style";

export default function LogoComponent(props) {
    return (
        <>
            { props.size === 'small' && <Logo source={require('../../assets/imgs/metal_ritual_logo_small.png')} /> }
            { props.size === 'medium' && <Logo source={require('../../assets/imgs/metal_ritual_logo_medium.png')} /> }
        </>
    );
}