import ModelViewer from "@/components/ModelViewer";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Cuboid,
    MousePointer2,
    RotateCcw,
    Sparkles,
    ZoomIn,
} from "lucide-react";

export default function ModelPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-emerald-600/10 animate-pulse" />
        <div className="relative container mx-auto px-4 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200/20 dark:border-purple-800/20 mb-8">
              <Cuboid className="w-4 h-4 text-purple-600 dark:text-purple-400 mr-2" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                Interactive 3D Model Viewer
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-slate-100 dark:via-purple-100 dark:to-slate-100 bg-clip-text text-transparent mb-6 leading-tight">
              3D Model
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Experience
              </span>
            </h1>

            <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-12 leading-relaxed max-w-3xl mx-auto">
              Explore interactive 3D models with realistic lighting, smooth
              controls, and stunning visual effects. Rotate, zoom, and interact
              with high-quality 3D assets.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Model Viewer Section */}
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* 3D Model Viewer */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden border-0 shadow-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                <div className="h-2 bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500" />
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg">
                      <Cuboid className="h-6 w-6" />
                    </div>
                    Toy Car 3D Model
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-400 text-lg">
                    Interactive 3D model with realistic lighting and smooth
                    controls
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-b-lg overflow-hidden">
                    <ModelViewer
                      url="https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/ToyCar/glTF-Binary/ToyCar.glb"
                      width="100%"
                      height={500}
                      environmentPreset="studio"
                      autoRotate={true}
                      autoRotateSpeed={0.5}
                      enableHoverRotation={true}
                      enableManualRotation={true}
                      enableManualZoom={true}
                      defaultZoom={100}
                      fadeIn={true}
                      ambientIntensity={0.4}
                      keyLightIntensity={1.2}
                      fillLightIntensity={0.6}
                      rimLightIntensity={1.0}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls & Info Panel */}
            <div className="space-y-6">
              {/* Controls Card */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <MousePointer2 className="h-5 w-5 text-blue-600" />
                    Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                      <MousePointer2 className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        Rotate
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Click and drag to rotate the model
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                      <ZoomIn className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        Zoom
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Scroll to zoom in and out
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                      <RotateCcw className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        Auto Rotate
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Model rotates automatically
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Model Info Card */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                <div className="h-1 bg-gradient-to-r from-emerald-500 to-blue-500" />
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-emerald-600" />
                    Model Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Format:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      glTF Binary
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Source:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      Khronos Group
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Lighting:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      Studio Environment
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">
                      Interactions:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      Full Control
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Features Card */}
              <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {[
                      "Realistic lighting",
                      "Smooth animations",
                      "Auto rotation",
                      "Mouse controls",
                      "Zoom functionality",
                      "Studio environment",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Info Section */}
          <div className="text-center">
            <div className="p-8 rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/50 dark:to-blue-950/50 border border-purple-100 dark:border-purple-800/30">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">
                Advanced 3D Rendering
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
                This 3D model viewer uses Three.js and React Three Fiber to
                provide smooth, interactive 3D experiences with realistic
                lighting, shadows, and environmental effects.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Three.js",
                  "React Three Fiber",
                  "glTF",
                  "WebGL",
                  "Interactive Controls",
                ].map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
