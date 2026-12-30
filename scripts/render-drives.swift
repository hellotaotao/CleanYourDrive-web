// Path-traces the drives on the home page, seen from straight above, with their shadows on a clear background:
//   swift scripts/render-drives.swift <folder> [samples per pixel] [only this picture]
// Writes stick, card, ssd, loose and pulled (the SSD on a white desk), plus the photos shown on the TV. The README says how to turn them into WebP.
import AppKit
import Metal

let out = URL(fileURLWithPath: CommandLine.arguments[1])
let samples = CommandLine.arguments.count > 2 ? Int(CommandLine.arguments[2])! : 1200

let source = """
#include <metal_stdlib>
using namespace metal;

// Lengths are millimetres. x is right, y is up on the page, z is towards the viewer. The desk is z = 0.
struct Job { float2 center; float2 size; int object; uint frame; uint perPass; float white; };
struct Hit { float d; int m; };
struct Mat { float3 color; float rough; float metal; float coat; };

static uint next(thread uint &s) { s = s * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
static float rnd(thread uint &s) { return float(next(s)) * 2.3283064365386963e-10; }

static float rect(float2 p, float2 b, float r) { float2 q = abs(p) - b + r; return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r; }
static float slab(float d2, float z, float mid, float half_, float e) {
  float2 w = float2(d2, abs(z - mid) - half_) + e;
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - e;
}
static float bezier(float2 pos, float2 A, float2 B, float2 C) {
  float best = 1e9; float2 last = A;
  for (int i = 1; i <= 14; i++) {
    float t = i / 14.0; float2 q = mix(mix(A, B, t), mix(B, C, t), t);
    float2 pa = pos - last, ba = q - last; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    best = min(best, length(pa - ba * h)); last = q;
  }
  return best;
}
// Four-point sparkle, as on the app icon.
static float sparkle(float2 p, float r) {
  p = abs(p); if (p.y > p.x) p = p.yx;
  float2 c = float2(r, r); float R = length(c - float2(r, 0.0));
  float curve = R - length(p - c * 1.0);
  return max(curve * 0.8, p.x - r);
}
static Hit add(Hit a, float d, int m) { return d < a.d ? Hit{d, m} : a; }

static float2 spin(float2 p, float a) { float c = cos(a), s = sin(a); return float2(c * p.x - s * p.y, s * p.x + c * p.y); }

static Hit scene(float3 p, int object) {
  Hit h = {1e9, 0};
  if (object == 3) { p.xy = spin(p.xy, 0.62); object = 0; }   // the same stick, lying at an angle
  if (object == 0) {                                   // USB stick, plug at the top
    float body = slab(rect(p.xy - float2(0, -21), float2(9.5, 21), 4.2), p.z, 4.2, 4.0, 1.3);
    body = max(body, -slab(sparkle(p.xy - float2(0, -21), 6.2), p.z, 8.4, 0.55, 0.05));
    h = add(h, body, 1);
    h = add(h, slab(sparkle(p.xy - float2(0, -21), 6.2), p.z, 4.0, 3.98, 0.05), 2);
    float plug = slab(rect(p.xy - float2(0, 5.5), float2(6, 7), 0.7), p.z, 4.2, 2.25, 0.35);
    float2 q = float2(abs(p.x) - 2.5, p.y - 7.6);
    plug = max(plug, -slab(rect(q, float2(1.15, 1.25), 0.15), p.z, 6.5, 0.9, 0.05));
    h = add(h, plug, 3);
    h = add(h, slab(rect(p.xy - float2(0, 0.1), float2(7.2, 0.9), 0.5), p.z, 4.2, 3.0, 0.4), 4);
  } else if (object == 1) {                            // SD card, contacts at the top
    float2 q = p.xy - float2(0, -6);
    float d2 = max(rect(q, float2(12, 16), 1.1), (q.x + q.y - 24.4) * 0.7071);
    float card = slab(d2, p.z, 1.3, 1.15, 0.28);
    card = max(card, -slab(rect(q - float2(0, -1.3), float2(10.4, 12.2), 0.7), p.z, 2.5, 0.16, 0.02));
    h = add(h, card, 5);
    h = add(h, slab(rect(q - float2(-11.6, 8.2), float2(0.9, 2.1), 0.3), p.z, 1.5, 0.8, 0.2), 9);
  } else {                                             // SSD on a short cable, plug at the top
    float2 q = p.xy - float2(60, -30);
    float d = slab(rect(q, float2(32, 20.5), 6.0), p.z, 5.2, 4.8, 1.5);
    float2 g = q; float cell = 2.6; g.x -= cell * clamp(round(g.x / cell), 2.0, 10.0);
    d = max(d, -(length(float2(max(rect(g, float2(0.55, 15.5), 0.55), 0.0), p.z - 10.1)) - 0.55));
    h = add(h, d, 6);
    h = add(h, slab(rect(p.xy - float2(0, 4.0), float2(4.1, 5), 1.2), p.z, 4.2, 1.25, 0.5), 3);
    h = add(h, slab(rect(p.xy - float2(0, -6), float2(5.4, 7), 1.8), p.z, 4.2, 2.9, 1.1), 7);
    h = add(h, slab(rect(p.xy - float2(24.2, -30), float2(7, 5.4), 1.8), p.z, 4.2, 2.9, 1.1), 7);
    float c = bezier(p.xy, float2(0, -10), float2(0, -30), float2(20, -30));
    h = add(h, length(float2(c, p.z - 4.2)) - 1.75, 8);
  }
  return h;
}

static float3 normalAt(float3 p, int o) {
  float2 e = float2(0.012, -0.012);
  return normalize(e.xyy * scene(p + e.xyy, o).d + e.yyx * scene(p + e.yyx, o).d + e.yxy * scene(p + e.yxy, o).d + e.xxx * scene(p + e.xxx, o).d);
}

// Studio light: a large softbox from the upper left, a narrow one from the right, an overhead sheet that
// fades from one corner to the other (it gives flat faces their sheen), and a dim room. o is relative to the object.
static float3 light(float3 o, float3 d) {
  if (d.z <= 0.0) return float3(0);
  float3 c = mix(float3(0.30, 0.36, 0.36), float3(0.46, 0.50, 0.50), d.z);
  float t = (150.0 - o.z) / d.z; float2 q = o.xy + d.xy * t;
  float2 k = q - float2(-125, 105); k = float2(k.x * 0.76 + k.y * 0.65, -k.x * 0.65 + k.y * 0.76);
  float key = smoothstep(8.0, -8.0, rect(k, float2(95, 62), 20.0));
  c += key * float3(5.4, 5.25, 5.0);
  float sheet = smoothstep(75.0, -75.0, dot(q, float2(0.82, -0.57))) * smoothstep(230.0, 90.0, length(q));
  c += sheet * float3(1.75, 1.72, 1.66);
  float side = smoothstep(6.0, -6.0, rect(q - float2(210, -10), float2(26, 130), 12.0));
  c += side * float3(3.2, 3.5, 3.7);
  return c;
}

static Hit march(float3 o, float3 d, int obj, thread float &t, float limit) {
  t = 0.0;
  for (int i = 0; i < 160; i++) {
    float3 p = o + d * t; Hit h = scene(p, obj);
    if (h.d < 0.002) return h;
    t += h.d * 0.9;
    if (t > limit || (p.z > 16.0 && d.z > 0.0)) break;
  }
  return {1e9, 0};
}

static float3 cosine(float3 n, thread uint &s) {
  float a = rnd(s) * 6.2831853, z = rnd(s) * 2.0 - 1.0, r = sqrt(max(0.0, 1.0 - z * z));
  return normalize(n * 1.0001 + float3(r * cos(a), r * sin(a), z));
}
static float3 glossy(float3 d, float3 n, float rough, thread uint &s) {
  float a = rough * rough, u = rnd(s), v = rnd(s) * 6.2831853;
  float ct = sqrt((1.0 - u) / (1.0 + (a * a - 1.0) * u)), st = sqrt(max(0.0, 1.0 - ct * ct));
  float3 up = abs(n.z) < 0.9 ? float3(0, 0, 1) : float3(1, 0, 0), x = normalize(cross(up, n)), y = cross(n, x);
  return reflect(d, normalize(x * st * cos(v) + y * st * sin(v) + n * ct));
}

static Mat material(int m, float3 p, int obj, texture2d<float> label) {
  constexpr sampler smp(filter::linear, mip_filter::linear, address::clamp_to_edge);
  switch (m) {
    case 1: return {float3(0.90, 0.915, 0.91), 0.34, 0, 0.045};
    case 2: return {float3(0.012, 0.29, 0.245), 0.45, 0, 0.018};
    case 3: return {p.z < 5.75 && obj != 2 && p.z > 5.2 ? float3(0.03) : float3(0.56, 0.57, 0.57), 0.30, 1, 0};
    case 4: return {float3(0.16, 0.18, 0.18), 0.5, 0, 0.04};
    case 5: {
      float2 q = p.xy - float2(0, -6) - float2(0, -1.3);
      if (abs(q.x) < 10.4 && abs(q.y) < 12.2 && p.z > 2.2) {
        float4 t = label.sample(smp, float2(q.x / 20.8 + 0.5, 0.5 - q.y / 24.4), level(0));
        return {pow(t.rgb, 2.2), 0.45, 0, 0.022};
      }
      return {float3(0.018, 0.022, 0.024), 0.5, 0, 0.02};
    }
    case 6: {
      float2 q = p.xy - float2(60, -30); float ink = 1.0;
      if (p.z > 9.95 && abs(q.x) < 32.0 && abs(q.y) < 20.5) ink = label.sample(smp, float2(q.x / 64.0 + 0.5, 0.5 - q.y / 41.0), level(0)).r;
      return {mix(float3(0.42, 0.13, 0.005), float3(1.0, 0.47, 0.03), ink), 0.36, 1, 0};
    }
    case 7: return {float3(0.80, 0.82, 0.82), 0.4, 0, 0.045};
    case 8: return {float3(0.78, 0.80, 0.80), 0.6, 0, 0.04};
    case 9: return {float3(0.75, 0.77, 0.77), 0.45, 0, 0.04};
  }
  return {float3(0.5), 0.5, 0, 0.04};
}

static float3 trace(float3 o, float3 d, int obj, float2 mid, float white, texture2d<float> label, thread uint &s) {
  float3 sum = 0, w = 1;
  for (int b = 0; b < 6; b++) {
    float t; float ground = d.z < 0.0 ? -o.z / d.z : 1e9;
    Hit h = march(o, d, obj, t, min(ground, 600.0));
    if (h.d > 1e8) {
      if (d.z >= 0.0) return sum + w * light(o - float3(mid, 0), d);
      o = o + d * ground; o.z = 0.004; w *= mix(float3(0.035, 0.20, 0.185), float3(0.82), white); d = cosine(float3(0, 0, 1), s); continue;
    }
    float3 p = o + d * t, n = normalAt(p, obj); if (dot(n, d) > 0.0) n = -n;
    Mat m = material(h.m, p, obj, label);
    float f = pow(1.0 - saturate(-dot(d, n)), 5.0);
    if (m.metal > 0.5) { d = glossy(d, n, m.rough, s); w *= m.color + (1.0 - m.color) * f; if (dot(d, n) <= 0.0) return sum; }
    else {
      float spec = m.coat + (1.0 - m.coat) * f * (1.0 - m.rough);
      if (rnd(s) < spec) { d = glossy(d, n, m.rough, s); if (dot(d, n) <= 0.0) return sum; }
      else { w *= m.color; d = cosine(n, s); }
    }
    o = p + n * 0.01;
    if (b > 2) { float q = max(w.x, max(w.y, w.z)); if (rnd(s) > q) return sum; w /= max(q, 1e-3); }
  }
  return sum;
}

kernel void render(texture2d<float, access::read_write> acc [[texture(0)]], texture2d<float> label [[texture(1)]],
                   constant Job &job [[buffer(0)]], uint2 id [[thread_position_in_grid]]) {
  uint s = id.x * 1973u + id.y * 9277u + job.frame * 26699u + 1u; next(s); next(s);
  float4 sum = 0; float2 dims = float2(acc.get_width(), acc.get_height());
  for (uint i = 0; i < job.perPass; i++) {
    float2 uv = (float2(id) + float2(rnd(s), rnd(s))) / dims - 0.5; uv.y = -uv.y;
    float2 at = job.center + uv * job.size;
    // The camera is far away: nearly flat, with just enough perspective to move the reflections across a face.
    float3 eye = float3(job.center, 900.0), dir = normalize(float3(at, 0.0) - eye);
    float3 o = eye + dir * ((16.0 - eye.z) / dir.z);
    float t; Hit h = march(o, dir, job.object, t, 60.0);
    float ground = -o.z / dir.z;
    if (h.d < 1e8 && t < ground) {
      float3 c = trace(o, dir, job.object, job.center, job.white, label, s);
      sum += float4(min(c, 12.0), 1);
    } else {
      // Desk: how much light the object keeps from this point. It becomes the shadow's alpha.
      float3 g = o + dir * ground; g.z = 0.004; float3 l = cosine(float3(0, 0, 1), s);
      float all = dot(light(g - float3(job.center, 0), l), float3(0.333)); float u;
      float lost = march(g, l, job.object, u, 200.0).d < 1e8 ? all : 0.0;
      sum += float4(0, 0, 0, lost / mix(2.1, 3.6, job.white));
    }
  }
  acc.write(acc.read(id) + sum, id);
}
"""

let only = CommandLine.arguments.count > 3 ? CommandLine.arguments[3] : nil

let device = MTLCreateSystemDefaultDevice()!
let queue = device.makeCommandQueue()!
let options = MTLCompileOptions()
let pipeline = try device.makeComputePipelineState(function: device.makeLibrary(source: source, options: options).makeFunction(name: "render")!)

struct Job { var center: SIMD2<Float>; var size: SIMD2<Float>; var object: Int32; var frame: UInt32; var perPass: UInt32; var white: Float }

func texture(_ w: Int, _ h: Int, _ draw: () -> Void) -> MTLTexture {
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: w * 4, bitsPerPixel: 32)!
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  draw()
  let d = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba8Unorm, width: w, height: h, mipmapped: false)
  let t = device.makeTexture(descriptor: d)!
  t.replace(region: MTLRegionMake2D(0, 0, w, h), mipmapLevel: 0, withBytes: rep.bitmapData!, bytesPerRow: rep.bytesPerRow)
  return t
}
func text(_ s: String, _ size: CGFloat, _ weight: NSFont.Weight, _ color: NSColor, _ x: CGFloat, _ y: CGFloat, kern: CGFloat = 0) {
  NSAttributedString(string: s, attributes: [.font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color, .kern: kern]).draw(at: NSPoint(x: x, y: y))
}

/// The printed label of the SD card.
let cardLabel = texture(832, 976) {
  NSColor(srgbRed: 0.95, green: 0.96, blue: 0.955, alpha: 1).setFill(); NSRect(x: 0, y: 0, width: 832, height: 976).fill()
  NSColor(srgbRed: 0.99, green: 0.72, blue: 0.10, alpha: 1).setFill(); NSRect(x: 0, y: 610, width: 832, height: 366).fill()
  let ink = NSColor(srgbRed: 0.07, green: 0.12, blue: 0.13, alpha: 1)
  text("64", 330, .bold, ink, 52, 40, kern: -14); text("GB", 128, .semibold, ink, 500, 96)
}
/// The engraving on the SSD: white is bare metal.
let ssdLabel = texture(1280, 820) {
  NSColor.white.setFill(); NSRect(x: 0, y: 0, width: 1280, height: 820).fill()
  text("1 TB", 104, .semibold, .black, 104, 72, kern: -2)
}

func render(_ name: String, object: Int32, label: MTLTexture = cardLabel, x: ClosedRange<Float>, y: ClosedRange<Float>, scale: Float, white: Float = 0) throws {
  if let only, only != name { return }
  let size = SIMD2(x.upperBound - x.lowerBound, y.upperBound - y.lowerBound)
  let w = Int(size.x * scale), h = Int(size.y * scale)
  let d = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba32Float, width: w, height: h, mipmapped: false)
  d.usage = [.shaderRead, .shaderWrite]; d.storageMode = .shared
  let acc = device.makeTexture(descriptor: d)!
  let zero = [Float](repeating: 0, count: w * h * 4)
  acc.replace(region: MTLRegionMake2D(0, 0, w, h), mipmapLevel: 0, withBytes: zero, bytesPerRow: w * 16)
  let perPass = 4, passes = max(1, samples / perPass)
  for frame in 0..<passes {
    var job = Job(center: SIMD2((x.lowerBound + x.upperBound) / 2, (y.lowerBound + y.upperBound) / 2), size: size, object: object, frame: UInt32(frame), perPass: UInt32(perPass), white: white)
    let buffer = queue.makeCommandBuffer()!, e = buffer.makeComputeCommandEncoder()!
    e.setComputePipelineState(pipeline); e.setTexture(acc, index: 0); e.setTexture(label, index: 1)
    e.setBytes(&job, length: MemoryLayout<Job>.stride, index: 0)
    e.dispatchThreads(MTLSize(width: w, height: h, depth: 1), threadsPerThreadgroup: MTLSize(width: 8, height: 8, depth: 1))
    e.endEncoding(); buffer.commit(); buffer.waitUntilCompleted()
    if let error = buffer.error { throw error }
  }
  var px = zero
  acc.getBytes(&px, bytesPerRow: w * 16, from: MTLRegionMake2D(0, 0, w, h), mipmapLevel: 0)
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bitmapFormat: .alphaNonpremultiplied, bytesPerRow: w * 4, bitsPerPixel: 32)!
  let bytes = rep.bitmapData!, n = Float(passes * perPass)
  for i in 0..<(w * h) {
    let a = min(px[i * 4 + 3] / n, 1)
    for c in 0..<3 {
      let v = a > 0.001 ? px[i * 4 + c] / n / a * 0.80 : 0
      let mapped = v * (1 + v * 0.10) / (1 + v * 0.32)       // soft shoulder, so whites keep their shape
      bytes[i * 4 + c] = UInt8(max(0, min(255, pow(max(mapped, 0), 1 / 2.2) * 255 + Float.random(in: 0..<1))))
    }
    bytes[i * 4 + 3] = UInt8(max(0, min(255, a * 255 + 0.5)))
  }
  try rep.representation(using: .png, properties: [:])!.write(to: out.appendingPathComponent(name + ".png"))
  print(name, w, h)
}

try FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)
try render("stick", object: 0, x: -24...24, y: -60...14, scale: 12)
try render("card", object: 1, x: -24...24, y: -38...12, scale: 12)
try render("ssd", object: 2, label: ssdLabel, x: -20...110, y: -70...11, scale: 9)
try render("loose", object: 3, x: -54...34, y: -66...26, scale: 16)
try render("pulled", object: 2, label: ssdLabel, x: -30...122, y: -90...24, scale: 9, white: 1)
if only != nil { exit(0) }

// The photos on the TV: four made-up landscapes.
let photos = """
#include <metal_stdlib>
using namespace metal;
static float hash(float2 p) { p = fract(p * float2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
static float noise(float2 p) {
  float2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + float2(1, 0)), f.x), mix(hash(i + float2(0, 1)), hash(i + 1.0), f.x), f.y);
}
static float fbm(float2 p, int n) { float a = 0.5, s = 0; for (int i = 0; i < n; i++) { s += a * noise(p); p = p * 2.03 + 17.7; a *= 0.5; } return s; }
static float ridge(float x, float seed, float rough) { return fbm(float2(x, seed), 7) * rough + (1.0 - abs(2.0 * noise(float2(x * 0.7, seed + 9.0)) - 1.0)) * 0.35; }

struct Look { float3 top, low, sun, near_, far_; float2 at; float seed; float water; float stars; };
static float3 view(float2 p, constant Look &k, thread bool &isLand) {
  float3 c = mix(k.low, k.top, pow(saturate(p.y * 1.15), 0.75));
  float d = length((p - k.at) * float2(1.0, 1.05));
  c += k.sun * (exp(-d * 5.0) * 0.55 + smoothstep(0.045, 0.038, d) * 1.2);
  float cl = fbm(p * float2(2.2, 8.0) + k.seed, 6);
  c = mix(c, mix(k.low, k.sun, 0.45) * 1.05, smoothstep(0.52, 0.78, cl) * 0.5 * smoothstep(0.3, 0.6, p.y) * (1.0 - k.stars));
  if (k.stars > 0.0) { float2 g = p * 150.0; float h = hash(floor(g)); c += step(0.994, h) * smoothstep(0.5, 0.0, length(fract(g) - 0.5)) * hash(floor(g) + 3.0) * smoothstep(0.35, 0.8, p.y); }
  isLand = false;
  for (int i = 0; i < 5; i++) {
    float f = i / 4.0, base = mix(0.47, 0.30 - 0.0 * k.water, f);
    float y = base + (ridge(p.x * mix(1.6, 2.6, f) + i * 7.3, k.seed + i * 3.1, 0.62) - 0.42) * mix(0.34, 0.24, f);
    if (p.y < y) {
      float depth = (y - p.y);
      float3 r = mix(k.far_, k.near_, pow(f, 0.8));
      float face = fbm(float2(p.x * 9.0 + depth * 14.0, p.y * 16.0) + i * 5.0, 6);
      r *= 0.72 + 0.6 * face; r += k.sun * 0.10 * smoothstep(0.05, 0.0, depth) * (1.0 - f);
      r = mix(r, mix(k.far_, k.low, 0.6), smoothstep(0.0, 0.26, depth) * (1.0 - f) * 0.75);
      c = r; isLand = true;
    }
  }
  return c;
}
kernel void photo(texture2d<float, access::write> to [[texture(0)]], constant Look &k [[buffer(0)]], uint2 id [[thread_position_in_grid]]) {
  float2 dims = float2(to.get_width(), to.get_height()); float3 sum = 0;
  for (int j = 0; j < 9; j++) {
    float2 uv = (float2(id) + float2(j % 3, j / 3) / 3.0) / dims; uv.y = 1.0 - uv.y; uv.x *= dims.x / dims.y;
    bool land; float3 c; float shore = k.water;
    if (uv.y < shore) {
      float z = (shore - uv.y) / shore, w = (fbm(float2(uv.x * 7.0, 1.0 / (0.06 + z) * 6.0), 5) - 0.5) * (0.02 + 0.09 * z);
      c = view(float2(uv.x + w, shore + (shore - uv.y) * 1.25 + w * 0.6), k, land) * mix(0.82, 0.5, z);
    } else c = view(uv, k, land);
    sum += c;
  }
  float3 c = sum / 9.0; float2 v = float2(id) / dims - 0.5; c *= 1.0 - dot(v, v) * 0.5;
  c = c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14);
  to.write(float4(pow(saturate(c), 1.0 / 2.2), 1), id);
}
"""
struct Look { var top, low, sun, near, far: SIMD3<Float>; var at: SIMD2<Float>; var seed, water, stars: Float }
let photo = try device.makeComputePipelineState(function: device.makeLibrary(source: photos, options: nil).makeFunction(name: "photo")!)
let looks = [
  Look(top: [0.10, 0.24, 0.52], low: [0.85, 0.62, 0.48], sun: [1.0, 0.72, 0.42], near: [0.016, 0.045, 0.055], far: [0.30, 0.36, 0.50], at: [0.95, 0.60], seed: 2.3, water: 0.27, stars: 0),
  Look(top: [0.16, 0.12, 0.34], low: [1.10, 0.36, 0.14], sun: [1.3, 0.52, 0.16], near: [0.030, 0.012, 0.030], far: [0.46, 0.16, 0.20], at: [0.42, 0.55], seed: 11.9, water: 0, stars: 0),
  Look(top: [0.07, 0.30, 0.66], low: [0.62, 0.80, 0.90], sun: [0.55, 0.55, 0.50], near: [0.045, 0.075, 0.035], far: [0.32, 0.46, 0.58], at: [0.20, 1.45], seed: 23.4, water: 0.22, stars: 0),
  Look(top: [0.006, 0.012, 0.045], low: [0.06, 0.20, 0.26], sun: [0.55, 0.68, 0.75], near: [0.002, 0.006, 0.010], far: [0.035, 0.08, 0.12], at: [0.98, 0.80], seed: 41.2, water: 0.24, stars: 1),
]
for (i, look) in looks.enumerated() {
  let w = 960, h = 720
  let d = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba8Unorm, width: w, height: h, mipmapped: false)
  d.usage = .shaderWrite; d.storageMode = .shared
  let t = device.makeTexture(descriptor: d)!, buffer = queue.makeCommandBuffer()!, e = buffer.makeComputeCommandEncoder()!
  var look = look
  e.setComputePipelineState(photo); e.setTexture(t, index: 0); e.setBytes(&look, length: MemoryLayout<Look>.stride, index: 0)
  e.dispatchThreads(MTLSize(width: w, height: h, depth: 1), threadsPerThreadgroup: MTLSize(width: 8, height: 8, depth: 1))
  e.endEncoding(); buffer.commit(); buffer.waitUntilCompleted()
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: w * 4, bitsPerPixel: 32)!
  t.getBytes(rep.bitmapData!, bytesPerRow: w * 4, from: MTLRegionMake2D(0, 0, w, h), mipmapLevel: 0)
  try rep.representation(using: .png, properties: [:])!.write(to: out.appendingPathComponent("photo-\(i + 1).png"))
}
