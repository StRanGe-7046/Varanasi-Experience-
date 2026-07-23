// Custom GLSL shaders tailored for Varanasi's unique spiritual atmosphere

export const GangaWaterShader = {
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;

    // Classic 3D Noise by Ashima Arts
    vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
    vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
    
    float snoise(vec3 v){
      const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
      const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i  = floor(v + dot(v, C.yyy) );
      vec3 x0 = v - i + dot(i, C.xxx) ;
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min( g.xyz, l.zxy );
      vec3 i2 = max( g.xyz, l.zxy );
      vec3 x1 = x0 - i1 + 1.0 * C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - D.yyy;
      i = mod(i, 289.0 );
      vec4 p = permute( permute( permute(
                 i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
               + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
      float n_ = 0.142857142857;
      vec3  ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_ );
      vec4 x = x_ *ns.x + ns.yyyy;
      vec4 y = y_ *ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4( x.xy, y.xy );
      vec4 b1 = vec4( x.zw, y.zw );
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
      vec3 p0 = vec3(a0.xy,h.x);
      vec3 p1 = vec3(a0.zw,h.y);
      vec3 p2 = vec3(a1.xy,h.z);
      vec3 p3 = vec3(a1.zw,h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                    dot(p2,x2), dot(p3,x3) ) );
    }

    void main() {
      vUv = uv;
      vec3 pos = position;
      
      // Calculate waves using combined noises
      float wave1 = snoise(vec3(pos.x * 0.1, pos.y * 0.1, uTime * 0.4)) * 0.3;
      float wave2 = snoise(vec3(pos.x * 0.25 + uTime * 0.2, pos.y * 0.25, uTime * 0.6)) * 0.12;
      pos.z += wave1 + wave2;

      vPosition = pos;
      
      // Estimate normal
      float eps = 0.05;
      float wX = snoise(vec3((pos.x + eps) * 0.1, pos.y * 0.1, uTime * 0.4)) * 0.3;
      float wY = snoise(vec3(pos.x * 0.1, (pos.y + eps) * 0.1, uTime * 0.4)) * 0.3;
      vec3 tangentX = vec3(eps, 0.0, wX - wave1);
      vec3 tangentY = vec3(0.0, eps, wY - wave1);
      vNormal = normalize(cross(tangentX, tangentY));

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 uWaterColor;
    uniform vec3 uSunColor;
    uniform vec3 uSunDirection;
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vec3(0.0, 0.0, 10.0) - vPosition);
      
      // Specular highlight from Sunrise Sun
      vec3 lightDir = normalize(uSunDirection);
      vec3 halfDir = normalize(lightDir + viewDir);
      float spec = pow(max(dot(normal, halfDir), 0.0), 64.0);
      vec3 specularColor = uSunColor * spec * 1.5;

      // Base water reflection & color blending
      float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);
      vec3 deepWater = uWaterColor;
      vec3 twilightReflection = vec3(0.9, 0.4, 0.1) * 0.2; // Twilight orange glow
      
      vec3 finalColor = mix(deepWater, twilightReflection, fresnel) + specularColor;
      
      // Add subtle shimmering ripples
      float shimm = sin(vPosition.x * 15.0 + uTime * 2.0) * cos(vPosition.y * 15.0 - uTime) * 0.05;
      finalColor += vec3(shimm * 0.2);

      gl_FragColor = vec4(finalColor, 0.95);
    }
  `
};

export const AartiFireShader = {
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec3 pos = position;
      // Animate fire mesh width/height fluttering
      float wave = sin(uTime * 10.0 + pos.y * 5.0) * 0.08 * (pos.y + 0.5);
      pos.x += wave;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      // Fire gradient (Yellow inside, Red outside, fade to transparent at top)
      vec2 center = vec2(0.5, 0.0);
      float dist = distance(vUv, center);
      
      float alpha = smoothstep(0.8, 0.0, vUv.y) * smoothstep(0.5, 0.0, abs(vUv.x - 0.5));
      
      vec3 innerColor = vec3(1.0, 0.9, 0.4); // Bright golden yellow
      vec3 outerColor = vec3(0.9, 0.2, 0.0); // Flame red-orange
      
      vec3 fireColor = mix(innerColor, outerColor, vUv.y * 1.2);
      
      gl_FragColor = vec4(fireColor, alpha * 0.9);
    }
  `
};

export const IncenseSmokeShader = {
  vertexShader: `
    uniform float uTime;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec3 pos = position;
      // Sway smoke gently
      pos.x += sin(uTime * 2.0 + pos.y * 3.0) * 0.25;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    void main() {
      // Soft smoke fade out at borders
      float centerGlow = smoothstep(0.5, 0.0, abs(vUv.x - 0.5));
      float verticalFade = smoothstep(0.0, 0.4, vUv.y) * smoothstep(1.0, 0.5, vUv.y);
      float opacity = centerGlow * verticalFade * 0.18;
      
      gl_FragColor = vec4(0.9, 0.88, 0.85, opacity); // Soft sandstone gray-white smoke
    }
  `
};
