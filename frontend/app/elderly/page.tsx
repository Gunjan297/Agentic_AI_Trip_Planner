"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ElderlyPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const [language, setLanguage] = useState("en");

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("⚠️ Use Chrome browser for voice input");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = language === "hi" ? "hi-IN" : "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      console.log("🎤 Listening...");
      setListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      console.log("🗣️ Heard:", transcript);

      // ✅ IMPORTANT FIX
      setInput((prev) => (prev ? prev + " " + transcript : transcript));
    };

    recognition.onerror = (event: any) => {
      console.error("Speech error:", event.error);
    };

    recognition.onend = () => {
      console.log("🛑 Stopped");
      setListening(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  const handleSubmit = async () => {
    setLoading(true);

    const res = await fetch("http://127.0.0.1:5000/api/plan_elderly_travel", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ user_input: input }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };


  const speakFullPlan = () => {
    if (!result || !result.itinerary) {
      alert("No plan to speak");
      return;
    }

    let text = "";

    const destination = result.destination || "your destination";
    const duration = result.duration || "some";

    // 🌍 LANGUAGE SWITCH
    if (language === "hi") {
      text += `आपकी यात्रा ${destination} के लिए ${duration} दिनों की है। `;
    } else {
      text += `Your trip to ${destination} is for ${duration} days. `;
    }

    result.itinerary.forEach((day: any) => {
      text += language === "hi" ? `दिन ${day.day}. ` : `Day ${day.day}. `;

      day.activities?.forEach((act: any) => {
        text += `${act.activity}. `;
        text += `${act.description}. `;

        if (act.rest_stop) {
          text +=
            language === "hi" ? "कृपया आराम करें। " : "Take a rest break. ";
        }
      });
    });

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = language === "hi" ? "hi-IN" : "en-US";
    speech.rate = 0.85;
    speech.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };
  return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6 text-xl leading-relaxed">
  <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-5xl font-extrabold text-center text-blue-700 drop-shadow-sm">
        👴 Elderly Friendly Travel Planner
      </h1>
      <Card className="bg-white shadow-lg border-0 rounded-2xl">
      <CardContent className="grid grid-cols-2 gap-4 text-lg font-medium">
  <div>🚶‍♂️ Reduced Walking</div>
  <div>🪑 Rest Stops Included</div>
  <div>🚕 Easy Transport</div>
  <div>♿ Accessible Locations</div>
  <div>🧘 Relaxed Schedule</div>
  <div>👨‍👩‍👧 Comfort Focused</div>
</CardContent>
      </Card>

      <p className="text-center text-muted-foreground mb-6 text-lg">
        आरामदायक, सुरक्षित और आसान यात्रा योजना (Comfort-first travel planning)
      </p>
      <Card>
        <CardHeader>
          <CardTitle>Accessible Travel Planning</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3 justify-center">
                  <Button
                  size="lg"
  className="rounded-xl px-6 text-lg"
                    variant={language === "en" ? "default" : "outline"}
                    onClick={() => setLanguage("en")}
                  >
                    English
                  </Button>

                  {/* <Button
                    size="lg"
  className="rounded-xl px-6 text-lg"
                    variant={language === "hi" ? "default" : "outline"}
                    onClick={() => setLanguage("hi")}
                  >
                    हिंदी
                  </Button> */}
                </div>
          <div className="flex gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., Plan a relaxed trip to Goa for my parents with less walking..."
              className="min-h-[160px] text-xl p-4 rounded-xl border-2 focus:border-blue-500"
            />
            <Button
  size="lg"
  className="rounded-xl px-4 text-xl bg-blue-600 hover:bg-blue-700"
  onClick={startListening}
>
  🎤 Speak
</Button>
          </div>

          {listening && <p>🎧 Listening...</p>}

          <Button   size="lg"
  className="w-full rounded-xl text-xl bg-green-600 hover:bg-green-700" onClick={handleSubmit} disabled={loading}>
            {loading ? "Planning..." : "Generate Plan"}
          </Button>
          {result && (
  <div className="flex gap-3">
    <Button  onClick={speakFullPlan} className="w-full">
      🔊 Listen Full Plan
    </Button>

    <Button
      variant="destructive"
      onClick={() => window.speechSynthesis.cancel()}
    >
      ⏹ Stop
    </Button>
  </div>
)}
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-6 mt-6">
          {/* Destination Header */}
          <Card className="bg-blue-100 border-0 shadow-md rounded-2xl">
            <CardHeader>
              <CardTitle className="text-2xl">
                📍 {result.destination}
              </CardTitle>
              <p className="text-lg">Duration: {result.duration} days</p>
            </CardHeader>
          </Card>

          {/* Day-wise Plan */}
          {result.itinerary?.map((day: any) => (
            <Card key={day.day} className="shadow-md rounded-2xl border-0 bg-white">
              <CardHeader>
                <CardTitle className="text-xl">📅 Day {day.day}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {day.activities.map((act: any, i: number) => (
                  <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 shadow-sm border">
                    <p className="font-bold text-xl text-blue-800">
                      ⏰ {act.time} — {act.activity}
                    </p>

                    <p className="text-lg mt-1 text-gray-700">{act.description}</p>

                    {act.rest_stop && (
                      <p className="text-sm mt-2 text-green-600">
                        🪑 Rest break included
                      </p>
                    )}

                    <p className="text-sm mt-1">
                      🚕 Easy transport recommended
                    </p>

                    <p className="text-sm">♿ Accessible location</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
    </div>
  );
}






















// "use client";

// import { useState, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// export default function ElderlyPage() {
//   const [input, setInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<any>(null);

//   const [listening, setListening] = useState(false);
//   const recognitionRef = useRef<any>(null);
//   const [language, setLanguage] = useState("en");

//   const startListening = () => {
//     const SpeechRecognition =
//       (window as any).SpeechRecognition ||
//       (window as any).webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       alert("⚠️ Use Chrome browser for voice input");
//       return;
//     }

//     const recognition = new SpeechRecognition();

//     recognition.lang = language === "hi" ? "hi-IN" : "en-US";
//     recognition.continuous = false;
//     recognition.interimResults = false;

//     recognition.onstart = () => {
//       console.log("🎤 Listening...");
//       setListening(true);
//     };

//     recognition.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       console.log("🗣️ Heard:", transcript);

//       // ✅ IMPORTANT FIX
//       setInput((prev) => (prev ? prev + " " + transcript : transcript));
//     };

//     recognition.onerror = (event: any) => {
//       console.error("Speech error:", event.error);
//     };

//     recognition.onend = () => {
//       console.log("🛑 Stopped");
//       setListening(false);
//     };

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   const handleSubmit = async () => {
//     setLoading(true);

//     const res = await fetch("http://127.0.0.1:5000/api/plan_elderly_travel", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ user_input: input }),
//     });

//     const data = await res.json();
//     setResult(data);
//     setLoading(false);
//   };

// const speakFullPlan = () => {
//   if (!result || !result.itinerary) {
//     alert("No plan to speak");
//     return;
//   }

//   let text = "";

//   const destination = result.destination || "your destination";
//   const duration = result.duration || "some";

//   // 🧠 Hindi + English mix (easy for elderly)
//   text += `आपकी यात्रा ${destination} के लिए ${duration} दिनों की है। `;

//   result.itinerary.forEach((day: any) => {
//     text += `दिन ${day.day}. `;

//     day.activities?.forEach((act: any) => {
//       text += `${act.activity}. `;
//       text += `${act.description}. `;

//       if (act.rest_stop) {
//         text += `कृपया आराम करें। `;
//       }
//     });
//   });

//   const speech = new SpeechSynthesisUtterance(text);

//   speech.lang = "hi-IN";   // 🔥 THIS IS THE MAIN CHANGE
//   speech.rate = 0.85;      // slow speaking
//   speech.pitch = 1;

//   window.speechSynthesis.cancel();
//   window.speechSynthesis.speak(speech);
// };
//   return (
// <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-6 text-xl leading-relaxed">
//   <div className="max-w-4xl mx-auto space-y-6">
//       <h1 className="text-5xl font-extrabold text-center text-blue-700 drop-shadow-sm">
//         👴 Elderly Friendly Travel Planner
//       </h1>
//       <Card className="bg-white shadow-lg border-0 rounded-2xl">
//       <CardContent className="grid grid-cols-2 gap-4 text-lg font-medium">
//   <div>🚶‍♂️ Reduced Walking</div>
//   <div>🪑 Rest Stops Included</div>
//   <div>🚕 Easy Transport</div>
//   <div>♿ Accessible Locations</div>
//   <div>🧘 Relaxed Schedule</div>
//   <div>👨‍👩‍👧 Comfort Focused</div>
// </CardContent>
//       </Card>

//       <p className="text-center text-muted-foreground mb-6 text-lg">
//         आरामदायक, सुरक्षित और आसान यात्रा योजना (Comfort-first travel planning)
//       </p>
//       <Card>
//         <CardHeader>
//           <CardTitle>Accessible Travel Planning</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="flex gap-3 justify-center">
//                   <Button
//                   size="lg"
//   className="rounded-xl px-6 text-lg"
//                     variant={language === "en" ? "default" : "outline"}
//                     onClick={() => setLanguage("en")}
//                   >
//                     English
//                   </Button>

//                   <Button
//                     size="lg"
//   className="rounded-xl px-6 text-lg"
//                     variant={language === "hi" ? "default" : "outline"}
//                     onClick={() => setLanguage("hi")}
//                   >
//                     हिंदी
//                   </Button>
//                 </div>
//           <div className="flex gap-2">
//             <Textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="e.g., Plan a relaxed trip to Goa for my parents with less walking..."
//               className="min-h-[160px] text-xl p-4 rounded-xl border-2 focus:border-blue-500"
//             />
//             <Button
//   size="lg"
//   className="rounded-xl px-4 text-xl bg-blue-600 hover:bg-blue-700"
//   onClick={startListening}
// >
//   🎤 Speak
// </Button>
//           </div>

//           {listening && <p>🎧 Listening...</p>}

//           <Button   size="lg"
//   className="w-full rounded-xl text-xl bg-green-600 hover:bg-green-700" onClick={handleSubmit} disabled={loading}>
//             {loading ? "Planning..." : "Generate Plan"}
//           </Button>
//           {result && (
//   <div className="flex gap-3">
//     <Button  onClick={speakFullPlan} className="w-full">
//       🔊 Listen Full Plan
//     </Button>

//     <Button
//       variant="destructive"
//       onClick={() => window.speechSynthesis.cancel()}
//     >
//       ⏹ Stop
//     </Button>
//   </div>
// )}
//         </CardContent>
//       </Card>

//       {result && (
//         <div className="space-y-6 mt-6">
//           {/* Destination Header */}
//           <Card className="bg-blue-100 border-0 shadow-md rounded-2xl">
//             <CardHeader>
//               <CardTitle className="text-2xl">
//                 📍 {result.destination}
//               </CardTitle>
//               <p className="text-lg">Duration: {result.duration} days</p>
//             </CardHeader>
//           </Card>

//           {/* Day-wise Plan */}
//           {result.itinerary?.map((day: any) => (
//             <Card key={day.day} className="shadow-md rounded-2xl border-0 bg-white">
//               <CardHeader>
//                 <CardTitle className="text-xl">📅 Day {day.day}</CardTitle>
//               </CardHeader>

//               <CardContent className="space-y-4">
//                 {day.activities.map((act: any, i: number) => (
//                   <div key={i} className="p-4 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 shadow-sm border">
//                     <p className="font-bold text-xl text-blue-800">
//                       ⏰ {act.time} — {act.activity}
//                     </p>

//                     <p className="text-lg mt-1 text-gray-700">{act.description}</p>

//                     {act.rest_stop && (
//                       <p className="text-sm mt-2 text-green-600">
//                         🪑 Rest break included
//                       </p>
//                     )}

//                     <p className="text-sm mt-1">
//                       🚕 Easy transport recommended
//                     </p>

//                     <p className="text-sm">♿ Accessible location</p>
//                   </div>
//                 ))}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//     </div>
//   );
// }

