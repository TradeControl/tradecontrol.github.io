import{I as e,N as t,Q as n,Z as r,nt as i,rt as a}from"./OrbitControls-C7E_k69N.js";var o=72,s=64,c=40,l=.72,u=Object.freeze([`substrate`,`physical`,`information`,`living`]),d=Object.freeze({presence:.68,breath:.42,coherence:.56,confluence:.72,substrateMagnet:.34,physicalMagnet:.28,informationMagnet:.42,livingMagnet:.36}),f=Object.freeze({presence:Object.freeze({min:0,max:1.4,step:.01}),breath:Object.freeze({min:0,max:1.2,step:.01}),coherence:Object.freeze({min:0,max:1,step:.01}),confluence:Object.freeze({min:0,max:1,step:.01}),substrateMagnet:Object.freeze({min:0,max:1,step:.01}),physicalMagnet:Object.freeze({min:0,max:1,step:.01}),informationMagnet:Object.freeze({min:0,max:1,step:.01}),livingMagnet:Object.freeze({min:0,max:1,step:.01})}),p=Object.freeze({substrate:Object.freeze({parameter:`substrateMagnet`,influence:`depth-and-horizon-pressure`}),physical:Object.freeze({parameter:`physicalMagnet`,influence:`condensation-and-warmth`}),information:Object.freeze({parameter:`informationMagnet`,influence:`coherence-and-filament-order`}),living:Object.freeze({parameter:`livingMagnet`,influence:`recursive-reach-and-phase-divergence`})});function m({direction:e,angularRadius:t,phaseOffset:n,phaseRate:r,influence:i}){return Object.freeze({direction:Object.freeze(e),angularRadius:t,phaseOffset:n,phaseRate:r,influence:i})}var h=Object.freeze({substrate:m({direction:[-.52,-.22,-.82],angularRadius:.92,phaseOffset:.4,phaseRate:.73,influence:`low-frequency-depth-pressure`}),physical:m({direction:[.38,-.08,-.92],angularRadius:.74,phaseOffset:2,phaseRate:1.07,influence:`warm-source-condensation`}),information:m({direction:[-.18,.38,-.91],angularRadius:.72,phaseOffset:3.7,phaseRate:.89,influence:`ordered-filament-articulation`}),living:m({direction:[.32,.32,-.89],angularRadius:.72,phaseOffset:5.1,phaseRate:1.31,influence:`recursive-living-reach`})}),g=Object.freeze({complete:0,substrate:1,physical:2,information:3,living:4,confluence:5});function _(e,t){if(!Number.isFinite(e))throw TypeError(`${t} must be finite.`);return e}function v(e,t){let n=f[e];if(!n)throw Error(`Unknown superstrate parameter '${e}'.`);if(_(t,`Superstrate ${e}`),t<n.min||t>n.max)throw RangeError(`Superstrate ${e} must be between ${n.min} and ${n.max}.`);return t}function y(e){return Object.fromEntries(Object.keys(d).map(t=>[t,v(t,Number(e[t]??d[t]))]))}function b(e,t){let n;if(e?.isVector3)n=[e.x,e.y,e.z];else if(Array.isArray(e)||ArrayBuffer.isView(e))n=Array.from(e);else if(e&&typeof e==`object`)n=[e.x,e.y,e.z];else throw TypeError(`${t} must be a three-component direction.`);if(n.length!==3)throw TypeError(`${t} must contain exactly three components.`);let r=new i(...n.map((e,n)=>_(Number(e),`${t}[${n}]`)));if(r.lengthSq()<1e-12)throw RangeError(`${t} cannot be a zero-length direction.`);return r.normalize()}function x(e,t){let n=_(Number(e),t);if(n<.18||n>1.45)throw RangeError(`${t} must be between 0.18 and 1.45.`);return n}function S(e,t={},n=null){let r=h[e];if(!r)throw Error(`Unknown superstrate source '${e}'.`);if(!t||typeof t!=`object`)throw TypeError(`Superstrate source '${e}' requires an object.`);let i=n?.direction??r.direction,a=n?.angularRadius??r.angularRadius;return{direction:b(t.direction??i,`Superstrate ${e} direction`),angularRadius:x(t.angularRadius??a,`Superstrate ${e} angular radius`)}}function C(e={}){if(!e||typeof e!=`object`)throw TypeError(`Superstrate sources require an object.`);for(let t of Object.keys(e))if(!h[t])throw Error(`Unknown superstrate source '${t}'.`);return Object.fromEntries(u.map(t=>[t,S(t,e[t]??{})]))}function w(e){return Object.freeze(Object.fromEntries(u.map(t=>{let n=e[t];return[t,Object.freeze({direction:Object.freeze(n.direction.toArray()),angularRadius:n.angularRadius})]})))}function T(e,n=1){_(e,`Superstrate phase`);let r=v(`breath`,Number(n)),i=t.clamp(.52+Math.sin(e*.113+.7)*.19+Math.sin(e*.173+2.1)*.12+Math.sin(e*.047+4.2)*.08,0,1);return t.clamp(.5+(i-.5)*r,0,1)}var E=`
    varying vec3 vSuperstrateDirection;

    void main()
    {
        vSuperstrateDirection = normalize( position );
        gl_Position = projectionMatrix * modelViewMatrix
            * vec4( position, 1.0 );
    }
`,D=`
    uniform float superstrateTime;
    uniform float superstratePresence;
    uniform float superstrateBreath;
    uniform float superstrateCoherence;
    uniform float superstrateConfluence;
    uniform float superstrateSubstrateMagnet;
    uniform float superstratePhysicalMagnet;
    uniform float superstrateInformationMagnet;
    uniform float superstrateLivingMagnet;
    uniform vec3 superstrateSubstrateDirection;
    uniform vec3 superstratePhysicalDirection;
    uniform vec3 superstrateInformationDirection;
    uniform vec3 superstrateLivingDirection;
    uniform float superstrateSubstrateAngularRadius;
    uniform float superstratePhysicalAngularRadius;
    uniform float superstrateInformationAngularRadius;
    uniform float superstrateLivingAngularRadius;
    uniform vec4 superstrateFieldPhases;
    uniform int superstrateDiagnosticView;
    varying vec3 vSuperstrateDirection;

    float superstrateHash( vec3 point )
    {
        point = fract( point * 0.1031 );
        point += dot( point, point.yzx + 33.33 );
        return fract( ( point.x + point.y ) * point.z );
    }

    float superstrateNoise( vec3 point )
    {
        vec3 cell = floor( point );
        vec3 local = fract( point );
        local = local * local * ( 3.0 - 2.0 * local );

        float n000 = superstrateHash( cell + vec3( 0.0, 0.0, 0.0 ) );
        float n100 = superstrateHash( cell + vec3( 1.0, 0.0, 0.0 ) );
        float n010 = superstrateHash( cell + vec3( 0.0, 1.0, 0.0 ) );
        float n110 = superstrateHash( cell + vec3( 1.0, 1.0, 0.0 ) );
        float n001 = superstrateHash( cell + vec3( 0.0, 0.0, 1.0 ) );
        float n101 = superstrateHash( cell + vec3( 1.0, 0.0, 1.0 ) );
        float n011 = superstrateHash( cell + vec3( 0.0, 1.0, 1.0 ) );
        float n111 = superstrateHash( cell + vec3( 1.0, 1.0, 1.0 ) );

        float n00 = mix( n000, n100, local.x );
        float n10 = mix( n010, n110, local.x );
        float n01 = mix( n001, n101, local.x );
        float n11 = mix( n011, n111, local.x );
        float n0 = mix( n00, n10, local.y );
        float n1 = mix( n01, n11, local.y );
        return mix( n0, n1, local.z );
    }

    float superstrateFbm( vec3 point )
    {
        mat3 turn = mat3(
             0.00,  0.80,  0.60,
            -0.80,  0.36, -0.48,
            -0.60, -0.48,  0.64
        );
        float value = 0.0;
        float amplitude = 0.52;
        for ( int band = 0; band < 4; band += 1 )
        {
            value += superstrateNoise( point ) * amplitude;
            point = turn * point * 2.03 + vec3( 0.71, -0.43, 0.29 );
            amplitude *= 0.49;
        }
        return value;
    }

    float superstratePulse( float phase )
    {
        return clamp(
            0.54
                + sin( phase ) * 0.19
                + sin( phase * 0.43 + 1.7 ) * 0.12
                + sin( phase * 0.17 + 4.1 ) * 0.07,
            0.0,
            1.0
        );
    }

    float superstrateDirectionalLobe(
        vec3 direction,
        vec3 sourceDirection,
        float angularRadius
    )
    {
        float outerEdge = cos( angularRadius );
        float innerEdge = cos( angularRadius * 0.28 );
        return smoothstep(
            outerEdge,
            innerEdge,
            dot( direction, normalize( sourceDirection ) )
        );
    }

    float superstrateSourceRadius(
        vec3 direction,
        vec3 sourceDirection
    )
    {
        return sqrt( max(
            0.0,
            2.0 * (
                1.0 - dot( direction, normalize( sourceDirection ) )
            )
        ) );
    }

    float superstratePairwiseConfluence(
        float substrateField,
        float physicalField,
        float informationField,
        float livingField
    )
    {
        float pairOverlap =
              substrateField * physicalField * 0.82
            + substrateField * informationField * 0.68
            + substrateField * livingField * 0.76
            + physicalField * informationField * 1.08
            + physicalField * livingField * 0.91
            + informationField * livingField * 1.14;
        return pairOverlap;
    }

    void main()
    {
        vec3 direction = normalize( vSuperstrateDirection );
        float time = superstrateTime;
        float breathAmount = clamp(
            superstrateBreath / 1.2,
            0.0,
            1.0
        );
        float substratePulse = superstratePulse(
            superstrateFieldPhases.x
        );
        float physicalPulse = superstratePulse(
            superstrateFieldPhases.y
        );
        float informationPulse = superstratePulse(
            superstrateFieldPhases.z
        );
        float livingPulse = superstratePulse(
            superstrateFieldPhases.w
        );
        float substrateEnvelope = mix(
            1.0,
            mix( 0.82, 1.18, substratePulse ),
            breathAmount
        );
        float physicalEnvelope = mix(
            1.0,
            mix( 0.80, 1.20, physicalPulse ),
            breathAmount
        );
        float informationEnvelope = mix(
            1.0,
            mix( 0.84, 1.16, informationPulse ),
            breathAmount
        );
        float livingEnvelope = mix(
            1.0,
            mix( 0.78, 1.22, livingPulse ),
            breathAmount
        );

        vec3 point = direction * (
            2.45 + superstrateCoherence * 0.78
        );
        float warpA = superstrateFbm(
            point * 0.73
                + vec3( time * 0.041, -time * 0.029, time * 0.023 )
        );
        float warpB = superstrateFbm(
            point.yzx * 0.86
                + vec3( -time * 0.033, time * 0.047, time * 0.018 )
        );
        vec3 warpedPoint = point + vec3(
            warpA - 0.5,
            warpB - 0.5,
            warpA - warpB
        ) * 0.38;

        float substrateNoise = superstrateFbm(
            warpedPoint * 0.82
                + vec3( time * 0.045, -time * 0.022, time * 0.028 )
        );
        float physicalNoise = superstrateFbm(
            warpedPoint * 1.17
                + vec3( -time * 0.083, time * 0.112, time * 0.047 )
                + vec3( 1.7, -0.4, 0.8 )
        );
        float informationNoise = superstrateFbm(
            warpedPoint * 1.91
                + vec3( time * 0.096, time * 0.037, -time * 0.071 )
                + vec3( -0.3, 1.9, -0.7 )
        );
        float livingNoise = superstrateFbm(
            warpedPoint * 1.34
                + vec3( -time * 0.052, time * 0.079, -time * 0.104 )
                + vec3(
                    substrateNoise,
                    physicalNoise,
                    informationNoise
                ) * 0.22
        );

        float substrateLobe = superstrateDirectionalLobe(
            direction,
            superstrateSubstrateDirection,
            superstrateSubstrateAngularRadius
        );
        float physicalLobe = superstrateDirectionalLobe(
            direction,
            superstratePhysicalDirection,
            superstratePhysicalAngularRadius
        );
        float informationLobe = superstrateDirectionalLobe(
            direction,
            superstrateInformationDirection,
            superstrateInformationAngularRadius
        );
        float livingLobe = superstrateDirectionalLobe(
            direction,
            superstrateLivingDirection,
            superstrateLivingAngularRadius
        );

        float informationRidge = pow(
            1.0 - abs( informationNoise * 2.0 - 1.0 ),
            mix( 2.0, 5.2, superstrateCoherence )
        );
        float livingRidge = pow(
            1.0 - abs( livingNoise * 2.0 - 1.0 ),
            3.0
        );
        float physicalFront = 0.84 + sin(
            superstrateSourceRadius(
                direction,
                superstratePhysicalDirection
            ) * 13.0 - superstrateFieldPhases.y * 1.07
        ) * 0.16;
        float livingFront = 0.87 + sin(
            superstrateSourceRadius(
                direction,
                superstrateLivingDirection
            ) * 11.0 - superstrateFieldPhases.w * 0.83
        ) * 0.13;

        float substrateField = substrateLobe
            * superstrateSubstrateMagnet
            * ( 0.16 + smoothstep( 0.27, 0.74, substrateNoise ) * 0.84 )
            * substrateEnvelope;
        float physicalField = physicalLobe
            * superstratePhysicalMagnet
            * ( 0.12 + smoothstep( 0.39, 0.81, physicalNoise ) * 0.88 )
            * physicalEnvelope
            * physicalFront;
        float informationField = informationLobe
            * superstrateInformationMagnet
            * ( 0.10 + informationRidge * 0.90 )
            * informationEnvelope;
        float livingField = livingLobe
            * superstrateLivingMagnet
            * ( 0.10
                + smoothstep( 0.29, 0.72, livingNoise ) * 0.55
                + livingRidge * 0.35 )
            * livingEnvelope
            * livingFront;

        float pairEnergy = superstratePairwiseConfluence(
            substrateField,
            physicalField,
            informationField,
            livingField
        );
        float confluenceNoise = superstrateFbm(
            warpedPoint * 2.23
                + vec3( time * 0.061, -time * 0.047, time * 0.083 )
                + vec3(
                    substrateNoise,
                    informationNoise,
                    livingNoise
                ) * 0.27
        );
        float confluenceRidge = pow(
            1.0 - abs( confluenceNoise * 2.0 - 1.0 ),
            2.7
        );
        float confluenceField = smoothstep( 0.018, 0.22, pairEnergy )
            * ( 0.46 + confluenceRidge * 0.54 )
            * superstrateConfluence;

        vec3 voidColour = vec3( 0.0005, 0.0007, 0.0013 );
        vec3 indigo = vec3( 0.025, 0.018, 0.061 );
        vec3 substrateColour = vec3( 0.036, 0.073, 0.116 );
        vec3 physicalColour = vec3( 0.132, 0.052, 0.027 );
        vec3 informationColour = vec3( 0.145, 0.178, 0.208 );
        vec3 livingColour = vec3( 0.082, 0.035, 0.105 );
        vec3 confluenceColour = vec3( 0.175, 0.197, 0.218 );

        float sourceEnvelope = substrateLobe * superstrateSubstrateMagnet
            + physicalLobe * superstratePhysicalMagnet
            + informationLobe * superstrateInformationMagnet
            + livingLobe * superstrateLivingMagnet;
        vec3 substrateContribution = substrateColour
            * substrateField * 0.42;
        vec3 physicalContribution = physicalColour
            * physicalField * 0.48;
        vec3 informationContribution = informationColour
            * informationField * 0.46;
        vec3 livingContribution = livingColour
            * livingField * 0.54;
        vec3 confluenceContribution = confluenceColour
            * confluenceField * 0.62;
        vec3 completeColour = voidColour
            + indigo * sourceEnvelope * 0.025
            + substrateContribution
            + physicalContribution
            + informationContribution
            + livingContribution
            + confluenceContribution;
        vec3 colour = completeColour;
        if ( superstrateDiagnosticView == 1 )
        {
            colour = voidColour + substrateContribution * 5.0;
        }
        else if ( superstrateDiagnosticView == 2 )
        {
            colour = voidColour + physicalContribution * 5.5;
        }
        else if ( superstrateDiagnosticView == 3 )
        {
            colour = voidColour + informationContribution * 2.2;
        }
        else if ( superstrateDiagnosticView == 4 )
        {
            colour = voidColour + livingContribution * 5.5;
        }
        else if ( superstrateDiagnosticView == 5 )
        {
            colour = voidColour + confluenceContribution * 2.0;
        }
        colour *= 0.30 + superstratePresence * 0.92;

        float stableGrain = superstrateHash(
            vec3( gl_FragCoord.xy, 17.0 )
        ) - 0.5;
        colour += stableGrain * 0.0014;
        gl_FragColor = vec4( max( colour, vec3( 0.0 ) ), 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
    }
`;function O(e){let t=new r({uniforms:e,vertexShader:E,fragmentShader:D,side:1,depthTest:!1,depthWrite:!1,transparent:!1,fog:!1,toneMapped:!0,dithering:!0});return t.name=`Metaphysical superstrate emergent field`,t.userData.emergentSuperstrate=Object.freeze({fieldModel:`supervenient-directional-field`,parallaxModel:`camera-centred-directional-shell`,textureInputCount:0,astronomicalObjectCount:0,starCount:0,lightCount:0,fieldLayerCount:5,sourceFieldCount:4,confluenceFieldCount:1,noiseBandCount:4,pulseBandCount:4,magnetCount:Object.keys(p).length,sourceLocalizationModel:`directional-lobes`,interactionModel:`pairwise-confluence`}),t}function k(e){return e?.isVector3?e:e?.position?.isVector3?e.position:null}function A({scene:r,observer:i=null,parameters:f={},sources:m={},radius:b=o,widthSegments:x=s,heightSegments:E=c,renderOrder:D=-1e3}){if(!r?.isObject3D||typeof r.add!=`function`)throw TypeError(`An emergent superstrate requires a Three.js scene.`);if(_(b,`Superstrate radius`),b<=0)throw RangeError(`Superstrate radius must be positive.`);if(!Number.isInteger(x)||x<3)throw RangeError(`Superstrate width segments must be an integer of at least 3.`);if(!Number.isInteger(E)||E<2)throw RangeError(`Superstrate height segments must be an integer of at least 2.`);if(!Number.isFinite(D))throw TypeError(`Superstrate render order must be finite.`);let A=y(f),j=C(m),M=new n(b,x,E);M.name=`Emergent superstrate directional shell`;let N={superstrateTime:{value:0},superstratePresence:{value:A.presence},superstrateBreath:{value:A.breath},superstrateCoherence:{value:A.coherence},superstrateConfluence:{value:A.confluence},superstrateSubstrateMagnet:{value:A.substrateMagnet},superstratePhysicalMagnet:{value:A.physicalMagnet},superstrateInformationMagnet:{value:A.informationMagnet},superstrateLivingMagnet:{value:A.livingMagnet},superstrateSubstrateDirection:{value:j.substrate.direction.clone()},superstratePhysicalDirection:{value:j.physical.direction.clone()},superstrateInformationDirection:{value:j.information.direction.clone()},superstrateLivingDirection:{value:j.living.direction.clone()},superstrateSubstrateAngularRadius:{value:j.substrate.angularRadius},superstratePhysicalAngularRadius:{value:j.physical.angularRadius},superstrateInformationAngularRadius:{value:j.information.angularRadius},superstrateLivingAngularRadius:{value:j.living.angularRadius},superstrateFieldPhases:{value:new a(h.substrate.phaseOffset,h.physical.phaseOffset,h.information.phaseOffset,h.living.phaseOffset)},superstrateDiagnosticView:{value:g.complete}},P=O(N),F=new e(M,P);F.name=`Disconnected metaphysical superstrate`,F.frustumCulled=!1,F.renderOrder=D;let I=k(i);I&&F.position.copy(I),r.add(F);let L=Object.freeze({presence:`superstratePresence`,breath:`superstrateBreath`,coherence:`superstrateCoherence`,confluence:`superstrateConfluence`,substrateMagnet:`superstrateSubstrateMagnet`,physicalMagnet:`superstratePhysicalMagnet`,informationMagnet:`superstrateInformationMagnet`,livingMagnet:`superstrateLivingMagnet`}),R=Object.freeze({substrate:Object.freeze({direction:`superstrateSubstrateDirection`,angularRadius:`superstrateSubstrateAngularRadius`}),physical:Object.freeze({direction:`superstratePhysicalDirection`,angularRadius:`superstratePhysicalAngularRadius`}),information:Object.freeze({direction:`superstrateInformationDirection`,angularRadius:`superstrateInformationAngularRadius`}),living:Object.freeze({direction:`superstrateLivingDirection`,angularRadius:`superstrateLivingAngularRadius`})}),z=!1,B=!0,V=!1,H=1,U=null,W=0,G=`complete`,K=null;function q(){if(z)throw Error(`The emergent superstrate is disposed.`)}function J(){return K=Object.freeze({revision:H,status:B?`active`:`hidden`,frozen:V,radius:b,widthSegments:x,heightSegments:E,vertexCount:M.getAttribute(`position`).count,triangleCount:M.getIndex().count/3,drawCallCount:1,textureInputCount:0,astronomicalObjectCount:0,starCount:0,lightCount:0,fieldLayerCount:5,sourceFieldCount:4,confluenceFieldCount:1,noiseBandCount:4,pulseBandCount:4,magnetCount:Object.keys(p).length,observerRelative:!0,fieldModel:`supervenient-directional-field`,parallaxModel:`camera-centred-directional-shell`,sourceLocalizationModel:`directional-lobes`,interactionModel:`pairwise-confluence`,fieldView:G,renderOrder:D,parameters:Object.freeze({...A}),sources:w(j),geometryUuid:M.uuid,materialUuid:P.uuid}),F.userData.emergentSuperstrate=K,K}function Y(){N.superstrateFieldPhases.value.set(h.substrate.phaseOffset+W*h.substrate.phaseRate,h.physical.phaseOffset+W*h.physical.phaseRate,h.information.phaseOffset+W*h.information.phaseRate,h.living.phaseOffset+W*h.living.phaseRate)}function X(e){let t=j[e],n=R[e];N[n.direction].value.copy(t.direction),N[n.angularRadius].value=t.angularRadius}function Z(e,t){q();let n=v(e,Number(t));return A[e]=n,N[L[e]].value=n,H+=1,J(),n}function Q(e){if(q(),!e||typeof e!=`object`)throw TypeError(`Superstrate magnets require an object.`);let t=[];for(let[n,r]of Object.entries(e)){let e=p[n];if(!e)throw Error(`Unknown superstrate magnet '${n}'.`);t.push([e.parameter,v(e.parameter,Number(r))])}for(let[e,n]of t)A[e]=n,N[L[e]].value=n;return H+=1,J(),Object.freeze(Object.fromEntries(t))}function $(e){if(q(),!e||typeof e!=`object`)throw TypeError(`Superstrate sources require an object.`);let t=[];for(let[n,r]of Object.entries(e)){if(!h[n])throw Error(`Unknown superstrate source '${n}'.`);t.push([n,S(n,r,j[n])])}for(let[e,n]of t)j[e].direction.copy(n.direction),j[e].angularRadius=n.angularRadius,X(e);return H+=1,J(),K.sources}function ee(e,t){return $({[e]:t})[e]}function te(e){if(q(),!Object.prototype.hasOwnProperty.call(g,e))throw Error(`Unknown superstrate field view '${e}'.`);return G=e,N.superstrateDiagnosticView.value=g[e],H+=1,J(),G}function ne(){q();for(let[e,t]of Object.entries(d))A[e]=t,N[L[e]].value=t;for(let e of u){let t=S(e);j[e].direction.copy(t.direction),j[e].angularRadius=t.angularRadius,X(e)}return W=0,U=null,N.superstrateTime.value=0,Y(),G=`complete`,N.superstrateDiagnosticView.value=g.complete,V=!1,B=!0,F.visible=!0,H+=1,J(),Object.freeze({...A})}return J(),{group:F,mesh:F,material:P,parameters:A,update(e,n=i){if(q(),_(e,`Superstrate time`),e<0)throw RangeError(`Superstrate time cannot be negative.`);let r=k(n);r&&F.position.copy(r);let a=U===null?0:t.clamp((e-U)/1e3,0,.05);return U=e,B&&!V&&(W=(W+a*l)%1048576,N.superstrateTime.value=W,Y()),K},setParameter:Z,setMagnets:Q,setSource:ee,setSources:$,setFieldView:te,setObserverPosition(e){q();let t=k(e);if(!t)throw TypeError(`Superstrate observer position must be a Three.js Vector3 or camera.`);return F.position.copy(t),F.position},setFrozen(e){return q(),V=!!e,H+=1,J(),V},setVisible(e){return q(),B=!!e,F.visible=B,H+=1,J(),B},reset:ne,getPhase(){return N.superstrateTime.value},getPulse(){return T(N.superstrateTime.value,A.breath)},getFieldPhases(){let e=N.superstrateFieldPhases.value;return Object.freeze({substrate:e.x,physical:e.y,information:e.z,living:e.w})},getFieldView(){return G},getSnapshot(){return K},dispose(){z||(z=!0,r.remove(F),M.dispose(),P.dispose(),K=null)}}}export{f as i,d as n,g as r,A as t};