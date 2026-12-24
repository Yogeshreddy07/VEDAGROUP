// A single GPU draw call: textured orthographic sphere, sunlight and atmospheric rim.
// No scene library, remote texture requests, or React updates in the animation loop.
const vertexSource = `
attribute vec2 position;
varying vec2 screen;
void main() { screen = position; gl_Position = vec4(position, 0., 1.); }
`;
const fragmentSource = `
precision highp float;
varying vec2 screen;
uniform sampler2D surface;
uniform float longitude;
const float PI = 3.14159265359;
void main() {
  vec2 p = screen * (280. / 225.);
  float r2 = dot(p,p);
  if (r2 > 1.) {
    float rim = exp(-(sqrt(r2)-1.) * 95.) * .32;
    gl_FragColor = vec4(.22, .52, .78, rim);
    return;
  }
  vec3 normal = vec3(p, sqrt(1.-r2));
  float tilt = 20. * PI / 180.;
  vec3 east = vec3(-sin(longitude), 0., cos(longitude));
  vec3 north = vec3(-sin(tilt)*cos(longitude), cos(tilt), -sin(tilt)*sin(longitude));
  vec3 forward = vec3(cos(tilt)*cos(longitude), sin(tilt), cos(tilt)*sin(longitude));
  vec3 world = normal.x * east + normal.y * north + normal.z * forward;
  vec2 uv = vec2(atan(world.z,world.x)/(2.*PI)+.5, asin(clamp(world.y,-1.,1.))/PI+.5);
  vec3 earth = texture2D(surface, uv).rgb;
  vec3 light = normalize(vec3(-.55,.6,1.));
  float daylight = max(dot(normal, light), 0.);
  vec3 colour = earth * (.22 + .95 * daylight);
  float ocean = smoothstep(.01,.12,earth.b-earth.r) * (1.-smoothstep(.35,.7,earth.r));
  float reflection = pow(max(dot(reflect(-light,normal),vec3(0.,0.,1.)),0.),32.);
  colour += vec3(.4,.57,.7) * reflection * ocean * .24;
  float atmosphere = pow(1.-normal.z,3.5);
  colour = mix(colour,vec3(.19,.43,.65),atmosphere*.65);
  gl_FragColor = vec4(colour,1.);
}
`;

export function projectMarket(lat: number, lon: number, centre = 35) {
  const rad = Math.PI / 180, phi = lat * rad, delta = (lon - centre) * rad, tilt = 20 * rad;
  return {
    x: Number((280 + 225 * Math.cos(phi) * Math.sin(delta)).toFixed(3)),
    y: Number((280 - 225 * (Math.cos(tilt) * Math.sin(phi) - Math.sin(tilt) * Math.cos(phi) * Math.cos(delta))).toFixed(3)),
  };
}

export function createEarthRenderer(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power', premultipliedAlpha: false });
  if (!gl) return null;
  const shaders: WebGLShader[] = [];
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  const dispose = () => {
    shaders.forEach(shader => gl.deleteShader(shader));
    gl.deleteBuffer(buffer); gl.deleteTexture(texture); gl.deleteProgram(program);
  };
  try {
    if (!program || !buffer || !texture) throw new Error('Unable to allocate globe resources');
    for (const [kind, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
      const shader = gl.createShader(kind);
      if (!shader) throw new Error('Unable to allocate globe shader');
      shaders.push(shader); gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('Globe shader unavailable');
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Globe renderer unavailable');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.uniform1i(gl.getUniformLocation(program, 'surface'), 0);
    const longitude = gl.getUniformLocation(program, 'longitude');
    return {
      draw: (degrees: number) => {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(longitude, degrees * Math.PI / 180);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      },
      dispose,
    };
  } catch {
    dispose();
    return null;
  }
}
