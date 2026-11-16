import{H as e,I as t,N as n,z as r}from"./OrbitControls-C7E_k69N.js";var i=300,a=260,o=1.6,s=Object.freeze({swellHeight:1.1,energy:1.25,crestTension:.7,crossCurrent:1,fineActivity:.9,currentSpeed:1.1,reflection:1.15}),c=Object.freeze({swellHeight:Object.freeze({min:.2,max:1.6,step:.05}),energy:Object.freeze({min:.25,max:2,step:.05}),crestTension:Object.freeze({min:0,max:1,step:.05}),crossCurrent:Object.freeze({min:0,max:1.5,step:.05}),fineActivity:Object.freeze({min:0,max:2,step:.05}),currentSpeed:Object.freeze({min:0,max:2.5,step:.05}),reflection:Object.freeze({min:0,max:2,step:.05})}),l=`
    uniform float substrateTime;
    uniform float substrateSwellHeight;
    uniform float substrateEnergy;
    uniform float substrateCrestTension;
    uniform float substrateCrossCurrent;
    varying vec2 vSubstratePoint;
    varying float vSubstrateEnergy;
    varying float vSubstrateCompression;
    varying float vSubstrateHeight;

    mat2 substrateRotation( float angle )
    {
        float cosine = cos( angle );
        float sine = sin( angle );
        return mat2( cosine, -sine, sine, cosine );
    }

    float substratePacketEnergy( vec2 point, float time )
    {
        vec2 firstCentre = vec2(
            sin( time * 0.17 ) * 31.0 + cos( time * 0.071 ) * 9.0,
            cos( time * 0.11 ) * 23.0
        );
        vec2 secondCentre = vec2(
            cos( time * 0.083 + 1.7 ) * 35.0,
            sin( time * 0.137 + 0.8 ) * 27.0
        );
        vec2 firstLocal = substrateRotation( 0.61 )
            * ( point - firstCentre );
        vec2 secondLocal = substrateRotation( -0.47 )
            * ( point - secondCentre );
        float firstPacket = exp( -(
            firstLocal.x * firstLocal.x * 0.0015
            + firstLocal.y * firstLocal.y * 0.0048
        ) );
        float secondPacket = exp( -(
            secondLocal.x * secondLocal.x * 0.0021
            + secondLocal.y * secondLocal.y * 0.0035
        ) );
        float travellingShear = 0.5 + 0.5 * sin(
            dot( point, vec2( 0.041, -0.029 ) ) + time * 0.21
        );
        float packetMix = clamp(
            firstPacket * 0.72
            + secondPacket * 0.61
            + travellingShear * 0.16,
            0.0,
            1.0
        );
        return mix( 0.52, 1.48, packetMix );
    }

    float substrateCrestWave( float phase, float tension )
    {
        float wave = sin( phase );
        float asymmetry = wave
            + tension * 0.28 * ( wave * wave - 0.5 );
        return asymmetry / ( 1.0 + tension * 0.14 );
    }

    float substrateHeight( vec2 point, float time )
    {
        vec2 primary = vec2( 0.873, 0.488 );
        vec2 counter = vec2( -0.416, 0.909 );
        vec2 transverse = vec2( 0.188, -0.982 );
        vec2 domainWarp = vec2(
            sin( dot( point, vec2( 0.033, 0.047 ) ) - time * 0.19 ),
            sin( dot( point, vec2( -0.052, 0.028 ) ) + time * 0.14 )
        );
        vec2 currentPoint = point
            + domainWarp * substrateCrossCurrent * 2.8;

        float firstSwell = substrateCrestWave(
            dot( currentPoint, primary ) * 0.18 + time * 0.31,
            substrateCrestTension
        );
        float secondSwell = substrateCrestWave(
            dot( currentPoint, counter ) * 0.27 - time * 0.23
                + firstSwell * substrateCrossCurrent * 0.31,
            substrateCrestTension
        );
        float thirdSwell = substrateCrestWave(
            dot( currentPoint, transverse ) * 0.13 + time * 0.16
                - secondSwell * substrateCrossCurrent * 0.27,
            substrateCrestTension
        );
        float macroPressure = firstSwell * 0.43
            + secondSwell * 0.35
            + thirdSwell * 0.22;

        float firstFold = substrateCrestWave(
            dot( currentPoint, vec2( -0.738, 0.675 ) ) * 0.62
                - time * 0.73 + secondSwell * 0.44,
            substrateCrestTension
        );
        float secondFold = substrateCrestWave(
            dot( currentPoint, vec2( 0.529, 0.849 ) ) * 0.84
                + time * 0.61 + firstFold * 0.39,
            substrateCrestTension
        );
        float thirdFold = substrateCrestWave(
            dot( currentPoint, vec2( 0.954, -0.299 ) ) * 1.13
                - time * 0.49 + secondFold * 0.33,
            substrateCrestTension
        );
        float crossingPressure = (
            firstFold * 0.37
            + secondFold * 0.34
            + thirdFold * 0.29
            + firstFold * secondFold * 0.13
        ) / 1.13;

        float localEnergy = substratePacketEnergy( point, time );
        float energyGain = 0.28 + substrateEnergy * 0.72;
        float crossingGain = substrateCrossCurrent / 1.5;
        return substrateSwellHeight * energyGain * (
            macroPressure * 0.7
            + crossingPressure * localEnergy * crossingGain * 0.3
        );
    }
`,u=`
    uniform float substrateTime;
    uniform float substrateFineActivity;
    uniform float substrateReflection;
    uniform float substrateCrossCurrent;
    uniform float substrateIlluminationScale;
    uniform float substrateWarmthScale;
    varying vec2 vSubstratePoint;
    varying float vSubstrateEnergy;
    varying float vSubstrateCompression;
    varying float vSubstrateHeight;

    float substrateFinePressure( vec2 point, float time )
    {
        vec2 fineWarp = vec2(
            sin( dot( point, vec2( 0.119, -0.173 ) ) + time * 0.47 ),
            sin( dot( point, vec2( 0.157, 0.091 ) ) - time * 0.39 )
        );
        vec2 currentPoint = point
            + fineWarp * ( 0.35 + substrateCrossCurrent * 0.42 );
        float firstPhase = dot(
            currentPoint,
            vec2( -0.913, 0.408 )
        ) * 1.37 - time * 1.17
            + sin( dot( point, vec2( 0.071, 0.109 ) ) - time * 0.13 )
                * 0.72;
        float first = sin( firstPhase ) * (
            1.0 - smoothstep( 0.42, 1.35, fwidth( firstPhase ) )
        );
        float secondPhase = dot(
            currentPoint,
            vec2( 0.367, 0.930 )
        ) * 2.09 + time * 0.91
            + first * 0.31
            + sin( dot( point, vec2( -0.096, 0.044 ) ) + time * 0.17 )
                * 0.61;
        float second = sin( secondPhase ) * (
            1.0 - smoothstep( 0.42, 1.35, fwidth( secondPhase ) )
        );
        float thirdPhase = dot(
            currentPoint,
            vec2( 0.784, -0.621 )
        ) * 3.17 - time * 0.79
            + second * 0.24
            + sin( dot( point, vec2( 0.052, -0.137 ) ) - time * 0.11 )
                * 0.53;
        float third = sin( thirdPhase ) * (
            1.0 - smoothstep( 0.42, 1.35, fwidth( thirdPhase ) )
        );
        return clamp( (
            first * 0.47
            + second * 0.33
            + third * 0.20
        ), -1.0, 1.0 );
    }

    vec3 substratePerturbNormal(
        vec3 surfacePosition,
        vec3 surfaceNormal,
        float height,
        float faceDirection
    )
    {
        vec3 sigmaX = dFdx( surfacePosition );
        vec3 sigmaY = dFdy( surfacePosition );
        vec3 firstCross = cross( sigmaY, surfaceNormal );
        vec3 secondCross = cross( surfaceNormal, sigmaX );
        float determinant = dot( sigmaX, firstCross ) * faceDirection;
        vec2 heightDerivative = vec2( dFdx( height ), dFdy( height ) );
        vec3 gradient = sign( determinant ) * (
            heightDerivative.x * firstCross
            + heightDerivative.y * secondCross
        );
        return normalize(
            abs( determinant ) * surfaceNormal - gradient
        );
    }
`;function d(e,t){if(!Number.isFinite(e))throw TypeError(`${t} must be finite.`);return e}function f(e,t){let n=c[e];if(!n)throw Error(`Unknown energetic sea parameter '${e}'.`);if(d(t,`Energetic sea ${e}`),t<n.min||t>n.max)throw RangeError(`Energetic sea ${e} must be between ${n.min} and ${n.max}.`);return t}function p(e){return Object.fromEntries(Object.keys(s).map(t=>[t,f(t,Number(e[t]??s[t]))]))}function m(e){let t=new r({color:463644,emissive:258,emissiveIntensity:.28,metalness:.04,roughness:.42,side:0,depthTest:!0,depthWrite:!0,transparent:!1,dithering:!0});return t.name=`Energetic substrate pressure material`,t.customProgramCacheKey=()=>`energetic-substrate-sea-v3-local-light`,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace(`#include <common>`,`
                #include <common>
                ${l}
            `).replace(`#include <beginnormal_vertex>`,`
                #include <beginnormal_vertex>
                const float substrateNormalStep = 0.22;
                float substrateCentreHeight = substrateHeight(
                    position.xz,
                    substrateTime
                );
                float substrateLeftHeight = substrateHeight(
                    position.xz - vec2( substrateNormalStep, 0.0 ),
                    substrateTime
                );
                float substrateRightHeight = substrateHeight(
                    position.xz + vec2( substrateNormalStep, 0.0 ),
                    substrateTime
                );
                float substrateDownHeight = substrateHeight(
                    position.xz - vec2( 0.0, substrateNormalStep ),
                    substrateTime
                );
                float substrateUpHeight = substrateHeight(
                    position.xz + vec2( 0.0, substrateNormalStep ),
                    substrateTime
                );
                vec2 substrateGradient = vec2(
                    substrateRightHeight - substrateLeftHeight,
                    substrateUpHeight - substrateDownHeight
                ) / ( 2.0 * substrateNormalStep );
                objectNormal = normalize(
                    objectNormal
                    + vec3(
                        -substrateGradient.x,
                        0.0,
                        -substrateGradient.y
                    )
                );
            `).replace(`#include <begin_vertex>`,`
                #include <begin_vertex>
                transformed.y += substrateCentreHeight;
                vSubstratePoint = position.xz;
                vSubstrateHeight = substrateCentreHeight;
                vSubstrateEnergy = substratePacketEnergy(
                    position.xz,
                    substrateTime
                );
                float substrateLaplacian = abs(
                    substrateLeftHeight
                    + substrateRightHeight
                    + substrateDownHeight
                    + substrateUpHeight
                    - 4.0 * substrateCentreHeight
                ) / ( substrateNormalStep * substrateNormalStep );
                vSubstrateCompression = smoothstep(
                    0.055,
                    0.82,
                    substrateLaplacian
                );
            `),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`
                #include <common>
                ${u}
            `).replace(`#include <color_fragment>`,`
                #include <color_fragment>
                float substrateFineMaterial = substrateFinePressure(
                    vSubstratePoint,
                    substrateTime
                );
                float substratePixelFootprint = max(
                    length( dFdx( vSubstratePoint ) ),
                    length( dFdy( vSubstratePoint ) )
                );
                float substrateFineFade = 1.0 - smoothstep(
                    0.09,
                    1.1,
                    substratePixelFootprint
                );
                substrateFineMaterial *= substrateFineFade;
                float substrateEnergySignal = clamp(
                    ( vSubstrateEnergy - 0.52 ) / 0.96,
                    0.0,
                    1.0
                );
                diffuseColor.rgb *= mix(
                    0.68,
                    1.28,
                    substrateEnergySignal
                );
                diffuseColor.rgb *= 1.0 + substrateFineMaterial * 0.045;
            `).replace(`#include <roughnessmap_fragment>`,`
                #include <roughnessmap_fragment>
                roughnessFactor = clamp(
                    roughnessFactor
                    - vSubstrateCompression * substrateReflection * 0.16
                    + substrateFineMaterial * 0.018,
                    0.18,
                    0.68
                );
            `).replace(`#include <normal_fragment_maps>`,`
                #include <normal_fragment_maps>
                float substrateFineHeight = substrateFineActivity
                    * 0.032
                    * substrateFineMaterial
                    * ( 0.72 + vSubstrateEnergy * 0.28 );
                normal = substratePerturbNormal(
                    -vViewPosition,
                    normal,
                    substrateFineHeight,
                    faceDirection
                );
            `).replace(`#include <lights_fragment_end>`,`
                #include <lights_fragment_end>
                reflectedLight.directDiffuse = vec3( 0.0 );
                reflectedLight.directSpecular = vec3( 0.0 );
                reflectedLight.indirectDiffuse = vec3( 0.0 );
                reflectedLight.indirectSpecular = vec3( 0.0 );

                vec3 substrateViewDirection = geometryViewDir;
                vec3 substrateKeyDirection = normalize(
                    mat3( viewMatrix ) * normalize( vec3( -13.0, 18.0, 9.0 ) )
                );
                vec3 substrateCrossDirection = normalize(
                    mat3( viewMatrix ) * normalize( vec3( 15.0, 7.0, -12.0 ) )
                );
                vec3 substrateWarmDirection = normalize(
                    mat3( viewMatrix ) * normalize( vec3( -9.0, 5.0, -18.0 ) )
                );
                vec3 substrateKeyColour = vec3( 0.807, 0.905, 1.0 ) * 4.03;
                vec3 substrateCrossColour = vec3( 0.266, 0.497, 0.658 ) * 2.35;
                vec3 substrateWarmColour = vec3( 0.680, 0.254, 0.098 )
                    * 1.29 * substrateWarmthScale;
                directLight.visible = true;
                directLight.direction = substrateKeyDirection;
                directLight.color = substrateKeyColour;
                RE_Direct(
                    directLight,
                    geometryPosition,
                    geometryNormal,
                    geometryViewDir,
                    geometryClearcoatNormal,
                    material,
                    reflectedLight
                );
                directLight.direction = substrateCrossDirection;
                directLight.color = substrateCrossColour;
                RE_Direct(
                    directLight,
                    geometryPosition,
                    geometryNormal,
                    geometryViewDir,
                    geometryClearcoatNormal,
                    material,
                    reflectedLight
                );
                directLight.direction = substrateWarmDirection;
                directLight.color = substrateWarmColour;
                RE_Direct(
                    directLight,
                    geometryPosition,
                    geometryNormal,
                    geometryViewDir,
                    geometryClearcoatNormal,
                    material,
                    reflectedLight
                );
                reflectedLight.indirectDiffuse += material.diffuseColor
                    * vec3( 0.267, 0.461, 0.580 )
                    * 1.18;

                float substrateFacing = clamp(
                    abs( dot( normal, substrateViewDirection ) ),
                    0.0,
                    1.0
                );
                float substrateFresnel = pow(
                    1.0 - substrateFacing,
                    2.45
                );
                vec3 substrateColdReflection = vec3( 0.035, 0.086, 0.132 );
                vec3 substrateWarmReflection = vec3( 0.092, 0.046, 0.021 );
                vec3 substrateReflectionColour = mix(
                    substrateWarmReflection,
                    substrateColdReflection,
                    clamp(
                        substrateEnergySignal * 0.72
                            + substrateFineMaterial * 0.14
                            + 0.18,
                        0.0,
                        1.0
                    )
                );
                float substrateReflectionEnergy = substrateReflection
                    * ( 0.08 + substrateFresnel * 0.76 )
                    * ( 0.54 + substrateEnergySignal * 0.46 );
                reflectedLight.indirectSpecular += substrateReflectionColour
                    * substrateReflectionEnergy;
                reflectedLight.indirectSpecular += vec3( 0.09, 0.12, 0.15 )
                    * vSubstrateCompression
                    * substrateReflection
                    * ( 0.07 + substrateFresnel * 0.93 );
                reflectedLight.directDiffuse *= substrateIlluminationScale;
                reflectedLight.directSpecular *= substrateIlluminationScale;
                reflectedLight.indirectDiffuse *= substrateIlluminationScale;
                reflectedLight.indirectSpecular *= substrateIlluminationScale;
            `),t.userData.compiledShader=n},t.userData.energeticSea=Object.freeze({textureInputCount:0,geometricBandCount:2,opticalBandCount:3,packetCount:2,lightingModel:`material-local`,sceneLightDependencyCount:0,phaseRateScale:o}),t}function h({scene:r,parameters:c={},extent:l=i,segments:u=a,illuminationScale:h=1,warmthScale:g=1}){if(!r?.isObject3D||typeof r.add!=`function`)throw TypeError(`An energetic sea requires a Three.js scene.`);if(d(l,`Energetic sea extent`),l<=0)throw RangeError(`Energetic sea extent must be positive.`);if(!Number.isInteger(u)||u<2)throw RangeError(`Energetic sea segments must be an integer of at least 2.`);if(d(h,`Energetic sea illumination scale`),h<0||h>1)throw RangeError(`Energetic sea illumination scale must be between 0 and 1.`);if(d(g,`Energetic sea warmth scale`),g<0||g>1)throw RangeError(`Energetic sea warmth scale must be between 0 and 1.`);let _=p(c),v=new e(l,l,u,u);v.rotateX(-Math.PI/2),v.name=`Energetic substrate study surface`;let y={substrateTime:{value:0},substrateSwellHeight:{value:_.swellHeight},substrateEnergy:{value:_.energy},substrateCrestTension:{value:_.crestTension},substrateCrossCurrent:{value:_.crossCurrent},substrateFineActivity:{value:_.fineActivity},substrateReflection:{value:_.reflection},substrateIlluminationScale:{value:h},substrateWarmthScale:{value:g}},b=m(y),x=new t(v,b);x.name=`Disconnected energetic substrate`,x.frustumCulled=!1,r.add(x);let S=!1,C=!0,w=!1,T=1,E=null,D=0,O=null;function k(){return O=Object.freeze({revision:T,status:C?`active`:`hidden`,frozen:w,extent:l,segments:u,vertexCount:v.getAttribute(`position`).count,triangleCount:v.getIndex().count/3,textureInputCount:0,geometricBandCount:2,opticalBandCount:3,packetCount:2,lightingModel:`material-local`,sceneLightDependencyCount:0,illuminationScale:h,warmthScale:g,phaseRateScale:o,geometryUuid:v.uuid,materialUuid:b.uuid}),x.userData.energeticSea=O,O}function A(e,t){if(S)throw Error(`The energetic sea is disposed.`);let n=f(e,Number(t));_[e]=n;let r={swellHeight:`substrateSwellHeight`,energy:`substrateEnergy`,crestTension:`substrateCrestTension`,crossCurrent:`substrateCrossCurrent`,fineActivity:`substrateFineActivity`,reflection:`substrateReflection`}[e];return r&&(y[r].value=n),T+=1,k(),n}function j(){if(S)throw Error(`The energetic sea is disposed.`);for(let[e,t]of Object.entries(s))_[e]=t;return y.substrateSwellHeight.value=_.swellHeight,y.substrateEnergy.value=_.energy,y.substrateCrestTension.value=_.crestTension,y.substrateCrossCurrent.value=_.crossCurrent,y.substrateFineActivity.value=_.fineActivity,y.substrateReflection.value=_.reflection,y.substrateTime.value=0,E=null,D=0,w=!1,T+=1,k(),Object.freeze({..._})}return k(),{group:x,mesh:x,parameters:_,update(e){if(S)throw Error(`The energetic sea is disposed.`);if(d(e,`Energetic sea time`),e<0)throw RangeError(`Energetic sea time cannot be negative.`);let t=E===null?0:n.clamp((e-E)/1e3,0,.05);return E=e,C&&!w&&(D=(D+t*_.currentSpeed*o)%1048576,y.substrateTime.value=D),O},setParameter:A,reset:j,setFrozen(e){if(S)throw Error(`The energetic sea is disposed.`);return w=!!e,T+=1,k(),w},setVisible(e){if(S)throw Error(`The energetic sea is disposed.`);return C=!!e,x.visible=C,T+=1,k(),C},getPhase(){return y.substrateTime.value},getSnapshot(){return O},dispose(){S||(S=!0,r.remove(x),v.dispose(),b.dispose(),O=null)}}}export{s as n,c as r,h as t};