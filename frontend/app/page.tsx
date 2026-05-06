// 'use client'
// import { useState } from "react";
// import { Loader2, Plane, MapPin, Hotel, UtensilsCrossed, Calendar } from 'lucide-react'
// import { Button } from '@/components/ui/button'
// import { Textarea } from '@/components/ui/textarea'
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
// import { Badge } from '@/components/ui/badge'

// interface TravelDetails{
//   destination:string
//   duration: number
//   budget: number
//   travelers: number
//   travel_type: string
//   interests: string[]
//   overview: string
// }

// interface Place {
//   name: string
//   description: string
//   category: string
//   location: string
//   how_to_reach: string
//   best_time: string
//   duration: string
//   entry_fee: string
//   rating: number
//   tips: string
//   image_url: string
//   maps_link: string
// }

// interface Restaurant {
//   name: string
//   cuisine: string
//   description: string
//   budget_level: string
//   avg_cost_per_person: string
//   location: string
//   rating: number
//   specialties: string[]
//   atmosphere: string
//   best_time: string
//   reservation_needed: boolean
//   image_url: string
//   maps_link: string
// }

// interface Hotel {
//   name: string
//   category: string
//   description: string
//   location: string
//   price_per_night: string
//   total_estimated: string
//   rating: number
//   amenities: string[]
//   room_type: string
//   proximity: string
//   booking_tip: string
//   image_url: string
//   maps_link: string
// }

// interface Activity {
//   time: string
//   activity: string
//   description: string
//   location: string
//   duration: string
//   cost: string
// }

// interface Itinerary {
//   day: number
//   title: string
//   activities: Activity[]
//   meals: {
//     breakfast: string
//     lunch: string
//     dinner: string
//   }
//   estimated_cost: string
//   tips: string
// }

// interface TravelPlan {
//   travel_details: TravelDetails
//   places: Place[]
//   restaurants: Restaurant[]
//   hotels: Hotel[]
//   itinerary: Itinerary[]
//   budget_breakdown: {
//     accommodation: number
//     food: number
//     activities: number
//     transportation: number
//     miscellaneous: number
//     total_estimated: number
//     user_budget: number
//     remaining: number
//     within_budget: boolean
//   }
// }

// export default function Home() {
//   const [userInput, setUserInput] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null)
//   const [error, setError] = useState('')

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     setTravelPlan(null)

//     try {
//       const response = await fetch('http://127.0.0.1:5000/api/plan_travel', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ user_input: userInput}),
//       })

//       const data = await response.json()

//       if (!response.ok) {
//         throw new Error(data.error || 'Failed to create travel plan')
//       }

//       setTravelPlan(data)
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'An error occurred')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="container mx-auto p-4">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold mb-2">AI Travel Planner</h1>
//         <p className="text-muted-foreground">Plan your perfect trip with AI-powered recommendations</p>
//       </div>

//        {/* Input Form */}
//       {!travelPlan && (
//         <Card className="max-w-3xl mx-auto">
//           <CardHeader>
//             <CardTitle>Describe Your Dream Trip</CardTitle>
//             <CardDescription>
//               Tell us about your destination, duration, budget, and interests
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <Textarea
//                 placeholder="e.g., I want to visit Tokyo for 5 days with a budget of $3000. I love anime, traditional temples, sushi, and shopping..."
//                 value={userInput}
//                 onChange={(e) => setUserInput(e.target.value)}
//                 className="min-h-[150px]"
//                 required
//               />
//               <Button
//                 type="submit"
//                 className="w-full"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Generating Your Travel Plan...
//                   </>
//                 ) : (
//                   <>
//                     <Plane className="mr-2 h-4 w-4" />
//                     Generate Travel Plan
//                   </>
//                 )}
//               </Button>
//             </form>
//             {error && (
//               <div className="mt-4 p-4 border rounded-lg text-destructive">
//                 {error}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       )}

//       {travelPlan && (
//         <div className="space-y-6">
//           {/* Summary Header */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Your Personalized Travel Plan</CardTitle>
//               <CardDescription>
//                 {travelPlan.travel_details.overview}
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div>
//                   <p className="text-sm text-muted-foreground">Destination</p>
//                   <p className="text-lg font-semibold">{travelPlan.travel_details.destination}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Duration</p>
//                   <p className="text-lg font-semibold">{travelPlan.travel_details.duration} days</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Budget</p>
//                   <p className="text-lg font-semibold">${travelPlan.travel_details.budget}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Travelers</p>
//                   <p className="text-lg font-semibold">{travelPlan.travel_details.travelers}</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Budget Breakdown */}
//           {travelPlan.budget_breakdown && (
//             <Card>
//               <CardHeader>
//                 <CardTitle>Budget Breakdown</CardTitle>
//                 <CardDescription>
//                   {travelPlan.budget_breakdown.within_budget
//                     ? `You're within budget! ${travelPlan.budget_breakdown.remaining >= 0 ? `$${travelPlan.budget_breakdown.remaining.toFixed(2)} remaining` : ''}`
//                     : `Budget exceeded by $${Math.abs(travelPlan.budget_breakdown.remaining).toFixed(2)}`
//                   }
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Accommodation</span>
//                     <span className="font-semibold">${travelPlan?.budget_breakdown?.accommodation ? travelPlan.budget_breakdown.accommodation.toFixed(2) : "0.00"}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Food & Dining</span>
//                     <span className="font-semibold">${travelPlan?.budget_breakdown?.food ? travelPlan.budget_breakdown.food.toFixed(2) : "0.00"}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Activities & Attractions</span>
//                     <span className="font-semibold">${travelPlan?.budget_breakdown?.activities ? travelPlan.budget_breakdown.activities.toFixed(2) : "0.00"}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Transportation</span>
//                     <span className="font-semibold">${travelPlan.budget_breakdown.transportation.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Miscellaneous</span>
//                     <span className="font-semibold">${travelPlan.budget_breakdown.miscellaneous.toFixed(2)}</span>
//                   </div>
//                   <div className="border-t pt-3 flex justify-between items-center">
//                     <span className="font-semibold">Total Estimated Cost</span>
//                     <span className="text-lg font-bold">${travelPlan.budget_breakdown.total_estimated.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="font-semibold">Your Budget</span>
//                     <span className="text-lg font-bold">${travelPlan.budget_breakdown.user_budget.toFixed(2)}</span>
//                   </div>
//                   <div className={`border-t pt-3 flex justify-between items-center ${travelPlan.budget_breakdown.within_budget ? 'text-green-600' : 'text-red-600'}`}>
//                     <span className="font-semibold">
//                       {travelPlan.budget_breakdown.within_budget ? 'Remaining' : 'Over Budget'}
//                     </span>
//                     <span className="text-lg font-bold">
//                       {travelPlan.budget_breakdown.within_budget ? '+' : '-'}
//                       ${Math.abs(travelPlan.budget_breakdown.remaining).toFixed(2)}
//                     </span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {/* Tabs for different sections */}
//           <Tabs defaultValue="itinerary" className="w-full">
//             <TabsList className="grid w-full grid-cols-4">
//               <TabsTrigger value="itinerary">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 Itinerary
//               </TabsTrigger>
//               <TabsTrigger value="places">
//                 <MapPin className="h-4 w-4 mr-2" />
//                 Places ({travelPlan.places.length})
//               </TabsTrigger>
//               <TabsTrigger value="restaurants">
//                 <UtensilsCrossed className="h-4 w-4 mr-2" />
//                 Restaurants ({travelPlan.restaurants.length})
//               </TabsTrigger>
//               <TabsTrigger value="hotels">
//                 <Hotel className="h-4 w-4 mr-2" />
//                 Hotels ({travelPlan.hotels.length})
//               </TabsTrigger>
//             </TabsList>
//             {/* Itinerary Tab */}
//             <TabsContent value="itinerary" className="space-y-4">
//               {travelPlan.itinerary.map((day) => (
//                 <Card key={day.day}>
//                   <CardHeader>
//                     <CardTitle>Day {day.day}: {day.title}</CardTitle>
//                     <CardDescription>
//                       Estimated Cost: {day.estimated_cost}
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     {day.activities.map((activity, idx) => (
//                       <div key={idx} className="border-l-2 pl-4">
//                         <div className="flex gap-3">
//                           <Badge variant="outline">{activity.time}</Badge>
//                           <div className="flex-1">
//                             <h4 className="font-semibold">{activity.activity}</h4>
//                             <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
//                             <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
//                               <span>{activity.location}</span>
//                               <span>{activity.duration}</span>
//                               <span>{activity.cost}</span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}

//                     <div className="grid grid-cols-3 gap-3 mt-4">
//                       <div>
//                         <p className="font-semibold text-sm">Breakfast</p>
//                         <p className="text-sm text-muted-foreground">{day.meals.breakfast}</p>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm">Lunch</p>
//                         <p className="text-sm text-muted-foreground">{day.meals.lunch}</p>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm">Dinner</p>
//                         <p className="text-sm text-muted-foreground">{day.meals.dinner}</p>
//                       </div>
//                     </div>

//                     {day.tips && (
//                       <div className="border p-3 rounded-lg">
//                         <p className="font-semibold text-sm">Tips for the Day</p>
//                         <p className="text-sm text-muted-foreground mt-1">{day.tips}</p>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               ))}
//             </TabsContent>
//             {/* Places Tab */}
//             <TabsContent value="places">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.places.map((place, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={place.image_url}
//                         alt={place.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src = 'https://source.unsplash.com/800x600/?landmark,tourism'
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start">
//                         <CardTitle className="text-lg">{place.name}</CardTitle>
//                         <Badge>{place.category}</Badge>
//                       </div>
//                       <CardDescription>
//                         Rating: {place.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{place.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 mt-0.5" />
//                           <span>{place.location}</span>
//                         </div>
//                         <p>{place.how_to_reach}</p>
//                         <div className="flex justify-between">
//                           <span>{place.best_time}</span>
//                           <span>{place.entry_fee}</span>
//                         </div>
//                       </div>
//                       {place.tips && (
//                         <div className="border p-2 rounded text-sm">
//                           <span className="font-semibold">Tip:</span> {place.tips}
//                         </div>
//                       )}
//                       <a
//                         href={place.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>
//             {/* Restaurants Tab */}
//             <TabsContent value="restaurants">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.restaurants.map((restaurant, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={restaurant.image_url}
//                         alt={restaurant.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src = 'https://source.unsplash.com/800x600/?food,restaurant'
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start">
//                         <CardTitle className="text-lg">{restaurant.name}</CardTitle>
//                         <Badge>{restaurant.budget_level}</Badge>
//                       </div>
//                       <CardDescription>
//                         {restaurant.cuisine} • Rating: {restaurant.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{restaurant.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex justify-between">
//                           <span>Price</span>
//                           <span>{restaurant.avg_cost_per_person}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Atmosphere</span>
//                           <span>{restaurant.atmosphere}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Best time</span>
//                           <span>{restaurant.best_time}</span>
//                         </div>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm mb-2">Must Try:</p>
//                         <div className="flex flex-wrap gap-2">
//                           {restaurant.specialties.map((item, i) => (
//                             <Badge key={i} variant="secondary">{item}</Badge>
//                           ))}
//                         </div>
//                       </div>
//                       {restaurant.reservation_needed && (
//                         <p className="text-sm">Reservation recommended</p>
//                       )}
//                       <a
//                         href={restaurant.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>

//             {/* Hotels Tab */}
//             <TabsContent value="hotels">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.hotels.map((hotel, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={hotel.image_url}
//                         alt={hotel.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src = 'https://source.unsplash.com/800x600/?hotel,luxury'
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start">
//                         <CardTitle className="text-lg">{hotel.name}</CardTitle>
//                         <Badge>{hotel.category}</Badge>
//                       </div>
//                       <CardDescription>
//                         Rating: {hotel.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{hotel.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex justify-between">
//                           <span>Per Night</span>
//                           <span>{hotel.price_per_night}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Total</span>
//                           <span className="font-semibold">{hotel.total_estimated}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Room</span>
//                           <span>{hotel.room_type}</span>
//                         </div>
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 mt-0.5" />
//                           <span className="text-xs">{hotel.proximity}</span>
//                         </div>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm mb-2">Amenities:</p>
//                         <div className="flex flex-wrap gap-2">
//                           {hotel.amenities.slice(0, 6).map((amenity, i) => (
//                             <Badge key={i} variant="secondary" className="text-xs">{amenity}</Badge>
//                           ))}
//                         </div>
//                       </div>
//                       {hotel.booking_tip && (
//                         <div className="border p-2 rounded text-sm">
//                           <span className="font-semibold">Tip:</span> {hotel.booking_tip}
//                         </div>
//                       )}
//                       <a
//                         href={hotel.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>
//           </Tabs>
//           {/* Back Button */}
//           <div className="text-center pt-8">
//             <Button
//               onClick={() => {
//                 setTravelPlan(null)
//                 setUserInput('')
//               }}
//               variant="outline"
//             >
//               Plan Another Trip
//             </Button>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }

// "use client";
// import { useState } from "react";
// import {
//   Loader2,
//   Plane,
//   MapPin,
//   Hotel,
//   UtensilsCrossed,
//   Calendar,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";
// import { useRef } from "react";

// interface TravelDetails {
//   destination: string;
//   duration: number;
//   budget: number;
//   travelers: number;
//   travel_type: string;
//   interests: string[];
//   overview: string;
// }

// interface Place {
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   how_to_reach: string;
//   best_time: string;
//   duration: string;
//   entry_fee: string;
//   rating: number;
//   tips: string;
//   image_url: string;
//   maps_link: string;
// }

// interface Restaurant {
//   name: string;
//   cuisine: string;
//   description: string;
//   budget_level: string;
//   avg_cost_per_person: string;
//   location: string;
//   rating: number;
//   specialties: string[];
//   atmosphere: string;
//   best_time: string;
//   reservation_needed: boolean;
//   image_url: string;
//   maps_link: string;
// }

// interface Flight {
//   airline: string;
//   route: string;
//   departure: string;
//   arrival: string;
//   duration: string;
//   price: string;
//   class: string;
//   booking_tip: string;
//   image_url: string;
// }

// interface Hotel {
//   name: string;
//   category: string;
//   description: string;
//   location: string;
//   price_per_night: string;
//   total_estimated: string;
//   rating: number;
//   amenities: string[];
//   room_type: string;
//   proximity: string;
//   booking_tip: string;
//   image_url: string;
//   maps_link: string;
// }

// interface Activity {
//   time: string;
//   activity: string;
//   description: string;
//   location: string;
//   duration: string;
//   cost: string;
// }

// interface Itinerary {
//   day: number;
//   title: string;
//   activities: Activity[];
//   meals: {
//     breakfast: string;
//     lunch: string;
//     dinner: string;
//   };
//   estimated_cost: string;
//   tips: string;
// }

// interface TravelPlan {
//   travel_details: TravelDetails;
//   places: Place[];
//   flights: Flight[];
//   restaurants: Restaurant[];
//   hotels: Hotel[];
//   itinerary: Itinerary[];
//   budget_breakdown: {
//     accommodation: number;
//     food: number;
//     activities: number;
//     transportation: number;
//     miscellaneous: number;
//     total_estimated: number;
//     user_budget: number;
//     remaining: number;
//     within_budget: boolean;
//   };
// }

// export default function Home() {
//   const [userInput, setUserInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
//   const [error, setError] = useState("");
//   const [listening, setListening] = useState(false);
//   const recognitionRef = useRef<any>(null);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setTravelPlan(null);

//     try {
//       const response = await fetch("http://127.0.0.1:5000/api/plan_travel", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ user_input: userInput }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to create travel plan");
//       }

//       setTravelPlan(data);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🎤 VOICE INPUT
//   const startListening = () => {
//     const SpeechRecognition =
//       (window as any).SpeechRecognition ||
//       (window as any).webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       alert("Speech Recognition not supported");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.continuous = false;

//     recognition.onstart = () => setListening(true);

//     recognition.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       setUserInput(transcript);
//     };

//     recognition.onend = () => setListening(false);

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   const stopListening = () => {
//     recognitionRef.current?.stop();
//     setListening(false);
//   };

//   // 🔊 TEXT TO SPEECH
//   const speakText = (text: string) => {
//     if (!text) return;

//     const speech = new SpeechSynthesisUtterance(text);
//     speech.lang = "en-US";
//     window.speechSynthesis.speak(speech);
//   };

//   return (
//     <div className="container mx-auto p-4">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold mb-2">AI Travel Planner</h1>
//         <div className="flex gap-4 mb-6">
//           <Button
//             variant="secondary"
//             onClick={() => (window.location.href = "/elderly")}
//           >
//             👴 Elderly Mode
//           </Button>
//         </div>
//         <p className="text-muted-foreground">
//           Plan your perfect trip with AI-powered recommendations
//         </p>
//       </div>

//       {/* Input Form */}
//       {!travelPlan && (
//         <Card className="max-w-3xl mx-auto">
//           <CardHeader>
//             <CardTitle>Describe Your Dream Trip</CardTitle>
//             <CardDescription>
//               Tell us about your destination, duration, budget, and interests
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="flex gap-2">
//                 <Textarea
//                   placeholder="e.g., I want to visit Tokyo..."
//                   value={userInput}
//                   onChange={(e) => setUserInput(e.target.value)}
//                   className="min-h-[150px]"
//                   required
//                 />

//                 {/* 🎤 VOICE BUTTON */}
//                 <Button type="button" onClick={startListening}>
//                   🎤
//                 </Button>
//               </div>

//               {/* LISTENING STATUS */}
//               {listening && <p className="text-sm">🎧 Listening...</p>}
//               <Button type="submit" className="w-full" disabled={loading}>
//                 {loading ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Generating Your Travel Plan...
//                   </>
//                 ) : (
//                   <>
//                     <Plane className="mr-2 h-4 w-4" />
//                     Generate Travel Plan
//                   </>
//                 )}
//               </Button>
//             </form>
//             {error && (
//               <div className="mt-4 p-4 border rounded-lg text-destructive">
//                 {error}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       )}

//       {travelPlan && (
//         <div className="space-y-6">
//           {/* Summary Header */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Your Personalized Travel Plan</CardTitle>
//               <CardDescription>
//                 {travelPlan.travel_details.overview}
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div>
//                   <p className="text-sm text-muted-foreground">Destination</p>
//                   <p className="text-lg font-semibold">
//                     {travelPlan.travel_details.destination}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Duration</p>
//                   <p className="text-lg font-semibold">
//                     {travelPlan.travel_details.duration} days
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Budget</p>
//                   <p className="text-lg font-semibold">
//                     ${travelPlan.travel_details.budget}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Travelers</p>
//                   <p className="text-lg font-semibold">
//                     {travelPlan.travel_details.travelers}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Budget Breakdown */}
//           {travelPlan.budget_breakdown && (
//             <Card>
//               <CardHeader>
//                 <CardTitle>Budget Breakdown</CardTitle>
//                 <CardDescription>
//                   {travelPlan.budget_breakdown.within_budget
//                     ? `You're within budget! ${travelPlan.budget_breakdown.remaining >= 0 ? `$${travelPlan.budget_breakdown.remaining.toFixed(2)} remaining` : ""}`
//                     : `Budget exceeded by $${Math.abs(travelPlan.budget_breakdown.remaining).toFixed(2)}`}
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Accommodation</span>
//                     <span className="font-semibold">
//                       $
//                       {travelPlan?.budget_breakdown?.accommodation
//                         ? travelPlan.budget_breakdown.accommodation.toFixed(2)
//                         : "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Food & Dining</span>
//                     <span className="font-semibold">
//                       $
//                       {travelPlan?.budget_breakdown?.food
//                         ? travelPlan.budget_breakdown.food.toFixed(2)
//                         : "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Activities & Attractions</span>
//                     <span className="font-semibold">
//                       $
//                       {travelPlan?.budget_breakdown?.activities
//                         ? travelPlan.budget_breakdown.activities.toFixed(2)
//                         : "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Transportation</span>
//                     <span className="font-semibold">
//                       ${travelPlan.budget_breakdown.transportation.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Miscellaneous</span>
//                     <span className="font-semibold">
//                       ${travelPlan.budget_breakdown.miscellaneous.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="border-t pt-3 flex justify-between items-center">
//                     <span className="font-semibold">Total Estimated Cost</span>
//                     <span className="text-lg font-bold">
//                       ${travelPlan.budget_breakdown.total_estimated.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="font-semibold">Your Budget</span>
//                     <span className="text-lg font-bold">
//                       ${travelPlan.budget_breakdown.user_budget.toFixed(2)}
//                     </span>
//                   </div>
//                   <div
//                     className={`border-t pt-3 flex justify-between items-center ${travelPlan.budget_breakdown.within_budget ? "text-green-600" : "text-red-600"}`}
//                   >
//                     <span className="font-semibold">
//                       {travelPlan.budget_breakdown.within_budget
//                         ? "Remaining"
//                         : "Over Budget"}
//                     </span>
//                     <span className="text-lg font-bold">
//                       {travelPlan.budget_breakdown.within_budget ? "+" : "-"}$
//                       {Math.abs(travelPlan.budget_breakdown.remaining).toFixed(
//                         2,
//                       )}
//                     </span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {/* Tabs for different sections */}
//           <Tabs defaultValue="itinerary" className="w-full">
//             <TabsList className="grid w-full grid-cols-5">
//               <TabsTrigger value="itinerary">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 Itinerary
//               </TabsTrigger>
//               <TabsTrigger value="places">
//                 <MapPin className="h-4 w-4 mr-2" />
//                 Places ({travelPlan.places.length})
//               </TabsTrigger>
//               <TabsTrigger value="restaurants">
//                 <UtensilsCrossed className="h-4 w-4 mr-2" />
//                 Restaurants ({travelPlan.restaurants.length})
//               </TabsTrigger>
//               <TabsTrigger value="hotels">
//                 <Hotel className="h-4 w-4 mr-2" />
//                 Hotels ({travelPlan.hotels.length})
//               </TabsTrigger>
//             </TabsList>
//             {/* Itinerary Tab */}
//             <TabsContent value="itinerary" className="space-y-4">
//               {travelPlan.itinerary.map((day) => (
//                 <Card key={day.day}>
//                   <CardHeader>
//                     <CardTitle>
//                       Day {day.day}: {day.title}
//                     </CardTitle>
//                     <CardDescription>
//                       Estimated Cost: {day.estimated_cost}
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     {day.activities.map((activity, idx) => (
//                       <div key={idx} className="border-l-2 pl-4">
//                         <div className="flex gap-3">
//                           <Badge variant="outline">{activity.time}</Badge>
//                           <div className="flex-1">
//                             <h4 className="font-semibold">
//                               {activity.activity}
//                             </h4>
//                             <p className="text-sm text-muted-foreground mt-1">
//                               {activity.description}
//                             </p>
//                             <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
//                               <span>{activity.location}</span>
//                               <span>{activity.duration}</span>
//                               <span>{activity.cost}</span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                     <TabsTrigger value="flights">
//                       <Plane className="h-4 w-4 mr-2" />
//                       Flights ({travelPlan.flights.length})
//                     </TabsTrigger>
//                     <div className="grid grid-cols-3 gap-3 mt-4">
//                       <div>
//                         <p className="font-semibold text-sm">Breakfast</p>
//                         <p className="text-sm text-muted-foreground">
//                           {day.meals.breakfast}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm">Lunch</p>
//                         <p className="text-sm text-muted-foreground">
//                           {day.meals.lunch}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm">Dinner</p>
//                         <p className="text-sm text-muted-foreground">
//                           {day.meals.dinner}
//                         </p>
//                       </div>
//                     </div>

//                     {day.tips && (
//                       <div className="border p-3 rounded-lg">
//                         <p className="font-semibold text-sm">
//                           Tips for the Day
//                         </p>
//                         <p className="text-sm text-muted-foreground mt-1">
//                           {day.tips}
//                         </p>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               ))}
//             </TabsContent>
//             {/* Places Tab */}
//             <TabsContent value="places">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.places.map((place, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={place.image_url}
//                         alt={place.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://source.unsplash.com/800x600/?landmark,tourism";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start">
//                         <CardTitle className="text-lg">{place.name}</CardTitle>
//                         <Badge>{place.category}</Badge>
//                       </div>
//                       <CardDescription>
//                         Rating: {place.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{place.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 mt-0.5" />
//                           <span>{place.location}</span>
//                         </div>
//                         <p>{place.how_to_reach}</p>
//                         <div className="flex justify-between">
//                           <span>{place.best_time}</span>
//                           <span>{place.entry_fee}</span>
//                         </div>
//                       </div>
//                       {place.tips && (
//                         <div className="border p-2 rounded text-sm">
//                           <span className="font-semibold">Tip:</span>{" "}
//                           {place.tips}
//                         </div>
//                       )}
//                       <a
//                         href={place.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>
//             {/* Restaurants Tab */}
//             <TabsContent value="restaurants">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.restaurants.map((restaurant, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={restaurant.image_url}
//                         alt={restaurant.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://source.unsplash.com/800x600/?food,restaurant";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start">
//                         <CardTitle className="text-lg">
//                           {restaurant.name}
//                         </CardTitle>
//                         <Badge>{restaurant.budget_level}</Badge>
//                       </div>
//                       <CardDescription>
//                         {restaurant.cuisine} • Rating: {restaurant.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{restaurant.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex justify-between">
//                           <span>Price</span>
//                           <span>{restaurant.avg_cost_per_person}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Atmosphere</span>
//                           <span>{restaurant.atmosphere}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Best time</span>
//                           <span>{restaurant.best_time}</span>
//                         </div>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm mb-2">Must Try:</p>
//                         <div className="flex flex-wrap gap-2">
//                           {restaurant.specialties.map((item, i) => (
//                             <Badge key={i} variant="secondary">
//                               {item}
//                             </Badge>
//                           ))}
//                         </div>
//                       </div>
//                       {restaurant.reservation_needed && (
//                         <p className="text-sm">Reservation recommended</p>
//                       )}
//                       <a
//                         href={restaurant.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>

//             {/* Hotels Tab */}
//             <TabsContent value="hotels">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.hotels.map((hotel, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={hotel.image_url}
//                         alt={hotel.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://source.unsplash.com/800x600/?hotel,luxury";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start">
//                         <CardTitle className="text-lg">{hotel.name}</CardTitle>
//                         <Badge>{hotel.category}</Badge>
//                       </div>
//                       <CardDescription>
//                         Rating: {hotel.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{hotel.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex justify-between">
//                           <span>Per Night</span>
//                           <span>{hotel.price_per_night}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Total</span>
//                           <span className="font-semibold">
//                             {hotel.total_estimated}
//                           </span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Room</span>
//                           <span>{hotel.room_type}</span>
//                         </div>
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 mt-0.5" />
//                           <span className="text-xs">{hotel.proximity}</span>
//                         </div>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm mb-2">Amenities:</p>
//                         <div className="flex flex-wrap gap-2">
//                           {hotel.amenities.slice(0, 6).map((amenity, i) => (
//                             <Badge
//                               key={i}
//                               variant="secondary"
//                               className="text-xs"
//                             >
//                               {amenity}
//                             </Badge>
//                           ))}
//                         </div>
//                       </div>
//                       {hotel.booking_tip && (
//                         <div className="border p-2 rounded text-sm">
//                           <span className="font-semibold">Tip:</span>{" "}
//                           {hotel.booking_tip}
//                         </div>
//                       )}
//                       <a
//                         href={hotel.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>
//           </Tabs>
//           <TabsContent value="flights">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {travelPlan.flights.map((flight, idx) => (
//                 <Card key={idx}>
//                   <div className="relative h-48">
//                     <img
//                       src={flight.image_url}
//                       alt={flight.airline}
//                       className="w-full h-full object-cover rounded-t-lg"
//                       onError={(e) => {
//                         e.currentTarget.src =
//                           "https://source.unsplash.com/800x600/?airplane";
//                       }}
//                     />
//                   </div>

//                   <CardHeader>
//                     <CardTitle>{flight.airline}</CardTitle>
//                     <CardDescription>{flight.route}</CardDescription>
//                   </CardHeader>

//                   <CardContent className="space-y-2 text-sm">
//                     <div className="flex justify-between">
//                       <span>Departure</span>
//                       <span>{flight.departure}</span>
//                     </div>

//                     <div className="flex justify-between">
//                       <span>Arrival</span>
//                       <span>{flight.arrival}</span>
//                     </div>

//                     <div className="flex justify-between">
//                       <span>Duration</span>
//                       <span>{flight.duration}</span>
//                     </div>

//                     <div className="flex justify-between font-semibold">
//                       <span>Price</span>
//                       <span>{flight.price}</span>
//                     </div>

//                     <div className="text-xs text-muted-foreground mt-2">
//                       💡 {flight.booking_tip}
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           </TabsContent>

//           {/* Back Button */}
//           <div className="text-center pt-8">
//             <Button
//               onClick={() => {
//                 setTravelPlan(null);
//                 setUserInput("");
//               }}
//               variant="outline"
//             >
//               Plan Another Trip
//             </Button>
//             <Button onClick={handleSubmit}>Plan Trip</Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// "use client";
// import { useState, useRef } from "react";
// import {
//   Loader2,
//   Plane,
//   MapPin,
//   Hotel,
//   UtensilsCrossed,
//   Calendar,
//   Stethoscope,
//   ShieldAlert,
//   PhoneCall,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";

// interface TravelDetails {
//   destination: string;
//   duration: number;
//   budget: number;
//   travelers: number;
//   travel_type: string;
//   interests: string[];
//   overview: string;
// }

// interface Place {
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   how_to_reach: string;
//   best_time: string;
//   duration: string;
//   entry_fee: string;
//   rating: number;
//   tips: string;
//   image_url: string;
//   maps_link: string;
// }

// interface Restaurant {
//   name: string;
//   cuisine: string;
//   description: string;
//   budget_level: string;
//   avg_cost_per_person: string;
//   location: string;
//   rating: number;
//   specialties: string[];
//   atmosphere: string;
//   best_time: string;
//   reservation_needed: boolean;
//   image_url: string;
//   maps_link: string;
// }

// interface Flight {
//   airline: string;
//   route: string;
//   departure: string;
//   arrival: string;
//   duration: string;
//   price: string;
//   class: string;
//   booking_tip: string;
//   image_url: string;
// }

// interface Hotel {
//   name: string;
//   category: string;
//   description: string;
//   location: string;
//   price_per_night: string;
//   total_estimated: string;
//   rating: number;
//   amenities: string[];
//   room_type: string;
//   proximity: string;
//   booking_tip: string;
//   image_url: string;
//   maps_link: string;
// }

// // NEW INTERFACES
// interface Service {
//   name: string;
//   type: string;
//   description: string;
//   location: string;
//   operating_hours: string;
//   contact_info: string;
//   coordinates: string;
//   maps_link: string;
// }

// interface Emergency {
//   police: string;
//   ambulance: string;
//   fire: string;
//   tourist_helpline: string;
//   general_advice: string;
// }

// interface Activity {
//   time: string;
//   activity: string;
//   description: string;
//   location: string;
//   duration: string;
//   cost: string;
// }

// interface Itinerary {
//   day: number;
//   title: string;
//   activities: Activity[];
//   meals: {
//     breakfast: string;
//     lunch: string;
//     dinner: string;
//   };
//   estimated_cost: string;
//   tips: string;
// }

// interface TravelPlan {
//   travel_details: TravelDetails;
//   places: Place[];
//   flights: Flight[];
//   restaurants: Restaurant[];
//   hotels: Hotel[];
//   services: Service[];      // NEW
//   emergency: Emergency;     // NEW
//   itinerary: Itinerary[];
//   budget_breakdown: {
//     accommodation: number;
//     food: number;
//     activities: number;
//     transportation: number;
//     miscellaneous: number;
//     total_estimated: number;
//     user_budget: number;
//     remaining: number;
//     within_budget: boolean;
//   };
// }

// export default function Home() {
//   const [userInput, setUserInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
//   const [error, setError] = useState("");
//   const [listening, setListening] = useState(false);
//   const recognitionRef = useRef<any>(null);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setTravelPlan(null);

//     try {
//       const response = await fetch("http://127.0.0.1:5000/api/plan_travel", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ user_input: userInput }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to create travel plan");
//       }

//       setTravelPlan(data);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🎤 VOICE INPUT
//   const startListening = () => {
//     const SpeechRecognition =
//       (window as any).SpeechRecognition ||
//       (window as any).webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       alert("Speech Recognition not supported");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.continuous = false;

//     recognition.onstart = () => setListening(true);

//     recognition.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       setUserInput(transcript);
//     };

//     recognition.onend = () => setListening(false);

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   const stopListening = () => {
//     recognitionRef.current?.stop();
//     setListening(false);
//   };

//   // 🔊 TEXT TO SPEECH
//   const speakText = (text: string) => {
//     if (!text) return;

//     const speech = new SpeechSynthesisUtterance(text);
//     speech.lang = "en-US";
//     window.speechSynthesis.speak(speech);
//   };

//   return (
//     <div className="container mx-auto p-4">
//       {/* Header */}
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold mb-2">AI Travel Planner</h1>
//         <div className="flex gap-4 mb-6">
//           <Button
//             variant="secondary"
//             onClick={() => (window.location.href = "/elderly")}
//           >
//             👴 Elderly Mode
//           </Button>
//         </div>
//         <p className="text-muted-foreground">
//           Plan your perfect trip with AI-powered recommendations
//         </p>
//       </div>

//       {/* Input Form */}
//       {!travelPlan && (
//         <Card className="max-w-3xl mx-auto">
//           <CardHeader>
//             <CardTitle>Describe Your Dream Trip</CardTitle>
//             <CardDescription>
//               Tell us about your destination, duration, budget, and interests
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleSubmit} className="space-y-4">
//               <div className="flex gap-2">
//                 <Textarea
//                   placeholder="e.g., I want to visit Tokyo..."
//                   value={userInput}
//                   onChange={(e) => setUserInput(e.target.value)}
//                   className="min-h-[150px]"
//                   required
//                 />

//                 {/* 🎤 VOICE BUTTON */}
//                 <Button type="button" onClick={startListening}>
//                   🎤
//                 </Button>
//               </div>

//               {/* LISTENING STATUS */}
//               {listening && <p className="text-sm">🎧 Listening...</p>}
//               <Button type="submit" className="w-full" disabled={loading}>
//                 {loading ? (
//                   <>
//                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                     Generating Your Travel Plan...
//                   </>
//                 ) : (
//                   <>
//                     <Plane className="mr-2 h-4 w-4" />
//                     Generate Travel Plan
//                   </>
//                 )}
//               </Button>
//             </form>
//             {error && (
//               <div className="mt-4 p-4 border rounded-lg text-destructive">
//                 {error}
//               </div>
//             )}
//           </CardContent>
//         </Card>
//       )}

//       {travelPlan && (
//         <div className="space-y-6">
//           {/* Summary Header */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Your Personalized Travel Plan</CardTitle>
//               <CardDescription>
//                 {travelPlan.travel_details.overview}
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                 <div>
//                   <p className="text-sm text-muted-foreground">Destination</p>
//                   <p className="text-lg font-semibold">
//                     {travelPlan.travel_details.destination}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Duration</p>
//                   <p className="text-lg font-semibold">
//                     {travelPlan.travel_details.duration} days
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Budget</p>
//                   <p className="text-lg font-semibold">
//                     ${travelPlan.travel_details.budget}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Travelers</p>
//                   <p className="text-lg font-semibold">
//                     {travelPlan.travel_details.travelers}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Budget Breakdown */}
//           {travelPlan.budget_breakdown && (
//             <Card>
//               <CardHeader>
//                 <CardTitle>Budget Breakdown</CardTitle>
//                 <CardDescription>
//                   {travelPlan.budget_breakdown.within_budget
//                     ? `You're within budget! ${travelPlan.budget_breakdown.remaining >= 0 ? `$${travelPlan.budget_breakdown.remaining.toFixed(2)} remaining` : ""}`
//                     : `Budget exceeded by $${Math.abs(travelPlan.budget_breakdown.remaining).toFixed(2)}`}
//                 </CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-3">
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Accommodation</span>
//                     <span className="font-semibold">
//                       $
//                       {travelPlan?.budget_breakdown?.accommodation
//                         ? travelPlan.budget_breakdown.accommodation.toFixed(2)
//                         : "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Food & Dining</span>
//                     <span className="font-semibold">
//                       $
//                       {travelPlan?.budget_breakdown?.food
//                         ? travelPlan.budget_breakdown.food.toFixed(2)
//                         : "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Activities & Attractions</span>
//                     <span className="font-semibold">
//                       $
//                       {travelPlan?.budget_breakdown?.activities
//                         ? travelPlan.budget_breakdown.activities.toFixed(2)
//                         : "0.00"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Transportation</span>
//                     <span className="font-semibold">
//                       ${travelPlan.budget_breakdown.transportation.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-sm">Miscellaneous</span>
//                     <span className="font-semibold">
//                       ${travelPlan.budget_breakdown.miscellaneous.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="border-t pt-3 flex justify-between items-center">
//                     <span className="font-semibold">Total Estimated Cost</span>
//                     <span className="text-lg font-bold">
//                       ${travelPlan.budget_breakdown.total_estimated.toFixed(2)}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="font-semibold">Your Budget</span>
//                     <span className="text-lg font-bold">
//                       ${travelPlan.budget_breakdown.user_budget.toFixed(2)}
//                     </span>
//                   </div>
//                   <div
//                     className={`border-t pt-3 flex justify-between items-center ${travelPlan.budget_breakdown.within_budget ? "text-green-600" : "text-red-600"}`}
//                   >
//                     <span className="font-semibold">
//                       {travelPlan.budget_breakdown.within_budget
//                         ? "Remaining"
//                         : "Over Budget"}
//                     </span>
//                     <span className="text-lg font-bold">
//                       {travelPlan.budget_breakdown.within_budget ? "+" : "-"}$
//                       {Math.abs(travelPlan.budget_breakdown.remaining).toFixed(
//                         2,
//                       )}
//                     </span>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {/* Tabs for different sections */}
//           <Tabs defaultValue="itinerary" className="w-full">
//             {/* Fixed TabsList Layout to accommodate all tabs comfortably */}
//             <TabsList className="flex flex-wrap w-full h-auto gap-2 p-2">
//               <TabsTrigger value="itinerary" className="flex-1">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 Itinerary
//               </TabsTrigger>
//               <TabsTrigger value="flights" className="flex-1">
//                 <Plane className="h-4 w-4 mr-2" />
//                 Flights ({travelPlan.flights?.length || 0})
//               </TabsTrigger>
//               <TabsTrigger value="places" className="flex-1">
//                 <MapPin className="h-4 w-4 mr-2" />
//                 Places ({travelPlan.places?.length || 0})
//               </TabsTrigger>
//               <TabsTrigger value="restaurants" className="flex-1">
//                 <UtensilsCrossed className="h-4 w-4 mr-2" />
//                 Dining ({travelPlan.restaurants?.length || 0})
//               </TabsTrigger>
//               <TabsTrigger value="hotels" className="flex-1">
//                 <Hotel className="h-4 w-4 mr-2" />
//                 Hotels ({travelPlan.hotels?.length || 0})
//               </TabsTrigger>
//               <TabsTrigger value="services" className="flex-1">
//                 <Stethoscope className="h-4 w-4 mr-2" />
//                 Services
//               </TabsTrigger>
//               <TabsTrigger value="emergency" className="flex-1 text-red-600 data-[state=active]:text-red-700">
//                 <ShieldAlert className="h-4 w-4 mr-2" />
//                 Emergency
//               </TabsTrigger>
//             </TabsList>

//             {/* Itinerary Tab */}
//             <TabsContent value="itinerary" className="space-y-4">
//               {travelPlan.itinerary.map((day) => (
//                 <Card key={day.day}>
//                   <CardHeader>
//                     <CardTitle>
//                       Day {day.day}: {day.title}
//                     </CardTitle>
//                     <CardDescription>
//                       Estimated Cost: {day.estimated_cost}
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     {day.activities.map((activity, idx) => (
//                       <div key={idx} className="border-l-2 pl-4">
//                         <div className="flex gap-3">
//                           <Badge variant="outline">{activity.time}</Badge>
//                           <div className="flex-1">
//                             <h4 className="font-semibold">
//                               {activity.activity}
//                             </h4>
//                             <p className="text-sm text-muted-foreground mt-1">
//                               {activity.description}
//                             </p>
//                             <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
//                               <span>{activity.location}</span>
//                               <span>{activity.duration}</span>
//                               <span>{activity.cost}</span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
                    
//                     <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t">
//                       <div>
//                         <p className="font-semibold text-sm">Breakfast</p>
//                         <p className="text-sm text-muted-foreground">
//                           {day.meals.breakfast}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm">Lunch</p>
//                         <p className="text-sm text-muted-foreground">
//                           {day.meals.lunch}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm">Dinner</p>
//                         <p className="text-sm text-muted-foreground">
//                           {day.meals.dinner}
//                         </p>
//                       </div>
//                     </div>

//                     {day.tips && (
//                       <div className="border p-3 rounded-lg bg-slate-50 mt-4">
//                         <p className="font-semibold text-sm">
//                           Tips for the Day
//                         </p>
//                         <p className="text-sm text-muted-foreground mt-1">
//                           {day.tips}
//                         </p>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               ))}
//             </TabsContent>

//             {/* Flights Tab */}
//             <TabsContent value="flights">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.flights?.map((flight, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={flight.image_url}
//                         alt={flight.airline}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <CardTitle>{flight.airline}</CardTitle>
//                       <CardDescription>{flight.route}</CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-2 text-sm">
//                       <div className="flex justify-between">
//                         <span>Departure</span>
//                         <span>{flight.departure}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Arrival</span>
//                         <span>{flight.arrival}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Duration</span>
//                         <span>{flight.duration}</span>
//                       </div>
//                       <div className="flex justify-between font-semibold">
//                         <span>Price</span>
//                         <span>{flight.price}</span>
//                       </div>
//                       <div className="text-xs text-muted-foreground mt-2 bg-slate-50 p-2 rounded">
//                         💡 {flight.booking_tip}
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>

//             {/* Places Tab */}
//             <TabsContent value="places">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.places.map((place, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={place.image_url}
//                         alt={place.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://images.unsplash.com/photo-1488646953014-c8cb21422703?auto=format&fit=crop&w=800&q=80";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start gap-2">
//                         <CardTitle className="text-lg">{place.name}</CardTitle>
//                         <Badge>{place.category}</Badge>
//                       </div>
//                       <CardDescription>
//                         Rating: {place.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{place.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
//                           <span>{place.location}</span>
//                         </div>
//                         <p>{place.how_to_reach}</p>
//                         <div className="flex justify-between">
//                           <span>{place.best_time}</span>
//                           <span className="font-semibold">{place.entry_fee}</span>
//                         </div>
//                       </div>
//                       {place.tips && (
//                         <div className="border p-2 rounded text-sm bg-slate-50">
//                           <span className="font-semibold">Tip:</span>{" "}
//                           {place.tips}
//                         </div>
//                       )}
//                       <a
//                         href={place.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block mt-4"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>

//             {/* Restaurants Tab */}
//             <TabsContent value="restaurants">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.restaurants.map((restaurant, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={restaurant.image_url}
//                         alt={restaurant.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start gap-2">
//                         <CardTitle className="text-lg">
//                           {restaurant.name}
//                         </CardTitle>
//                         <Badge>{restaurant.budget_level}</Badge>
//                       </div>
//                       <CardDescription>
//                         {restaurant.cuisine} • Rating: {restaurant.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{restaurant.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex justify-between">
//                           <span>Avg Price</span>
//                           <span className="font-semibold">{restaurant.avg_cost_per_person}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Atmosphere</span>
//                           <span>{restaurant.atmosphere}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Best time</span>
//                           <span>{restaurant.best_time}</span>
//                         </div>
//                       </div>
//                       <div>
//                         <p className="font-semibold text-sm mb-2">Must Try:</p>
//                         <div className="flex flex-wrap gap-2">
//                           {restaurant.specialties.map((item, i) => (
//                             <Badge key={i} variant="secondary">
//                               {item}
//                             </Badge>
//                           ))}
//                         </div>
//                       </div>
//                       {restaurant.reservation_needed && (
//                         <p className="text-xs text-orange-600 font-semibold mt-2">⚠️ Reservation recommended</p>
//                       )}
//                       <a
//                         href={restaurant.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block mt-4"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>

//             {/* Hotels Tab */}
//             <TabsContent value="hotels">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.hotels.map((hotel, idx) => (
//                   <Card key={idx}>
//                     <div className="relative h-48">
//                       <img
//                         src={hotel.image_url}
//                         alt={hotel.name}
//                         className="w-full h-full object-cover rounded-t-lg"
//                         onError={(e) => {
//                           e.currentTarget.src =
//                             "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80";
//                         }}
//                       />
//                     </div>
//                     <CardHeader>
//                       <div className="flex justify-between items-start gap-2">
//                         <CardTitle className="text-lg">{hotel.name}</CardTitle>
//                         <Badge>{hotel.category}</Badge>
//                       </div>
//                       <CardDescription>
//                         Rating: {hotel.rating}/5.0
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-3">
//                       <p className="text-sm">{hotel.description}</p>
//                       <div className="space-y-2 text-sm">
//                         <div className="flex justify-between">
//                           <span>Per Night</span>
//                           <span>{hotel.price_per_night}</span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Total</span>
//                           <span className="font-semibold text-primary">
//                             {hotel.total_estimated}
//                           </span>
//                         </div>
//                         <div className="flex justify-between">
//                           <span>Room</span>
//                           <span>{hotel.room_type}</span>
//                         </div>
//                         <div className="flex items-start gap-2 pt-2">
//                           <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
//                           <span className="text-xs text-muted-foreground">{hotel.proximity}</span>
//                         </div>
//                       </div>
//                       <div className="pt-2">
//                         <p className="font-semibold text-sm mb-2">Amenities:</p>
//                         <div className="flex flex-wrap gap-2">
//                           {hotel.amenities.slice(0, 6).map((amenity, i) => (
//                             <Badge
//                               key={i}
//                               variant="secondary"
//                               className="text-xs"
//                             >
//                               {amenity}
//                             </Badge>
//                           ))}
//                         </div>
//                       </div>
//                       {hotel.booking_tip && (
//                         <div className="border p-2 rounded text-sm bg-slate-50 mt-2">
//                           <span className="font-semibold">Tip:</span>{" "}
//                           {hotel.booking_tip}
//                         </div>
//                       )}
//                       <a
//                         href={hotel.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block mt-4"
//                       >
//                         <Button className="w-full" variant="outline" size="sm">
//                           View on Maps
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </TabsContent>

//             {/* NEW: Services Tab */}
//             <TabsContent value="services">
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {travelPlan.services?.map((service, idx) => (
//                   <Card key={idx}>
//                     <CardHeader>
//                       <div className="flex justify-between items-start gap-2">
//                         <CardTitle className="text-lg">{service.name}</CardTitle>
//                         <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
//                           {service.type}
//                         </Badge>
//                       </div>
//                     </CardHeader>
//                     <CardContent className="space-y-4 text-sm">
//                       <p>{service.description}</p>
//                       <div className="space-y-2">
//                         <div className="flex items-start gap-2">
//                           <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
//                           <span>{service.location}</span>
//                         </div>
//                         <div className="flex items-start gap-2">
//                           <Calendar className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
//                           <span className="font-medium">{service.operating_hours}</span>
//                         </div>
//                         <div className="flex items-start gap-2">
//                           <PhoneCall className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
//                           <span>{service.contact_info}</span>
//                         </div>
//                       </div>
//                       <a
//                         href={service.maps_link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="block mt-4"
//                       >
//                         <Button className="w-full" variant="secondary" size="sm">
//                           Directions
//                         </Button>
//                       </a>
//                     </CardContent>
//                   </Card>
//                 ))}
//                 {(!travelPlan.services || travelPlan.services.length === 0) && (
//                   <div className="col-span-full p-8 text-center text-muted-foreground border rounded-lg border-dashed">
//                     No service information found for this destination.
//                   </div>
//                 )}
//               </div>
//             </TabsContent>

//             {/* NEW: Emergency Tab */}
//             <TabsContent value="emergency">
//               <div className="max-w-3xl mx-auto">
//                 <Card className="border-red-200 shadow-sm">
//                   <CardHeader className="bg-red-50 border-b border-red-100 rounded-t-lg">
//                     <div className="flex items-center gap-2">
//                       <ShieldAlert className="h-6 w-6 text-red-600" />
//                       <CardTitle className="text-red-900">Emergency Contacts & Safety</CardTitle>
//                     </div>
//                     <CardDescription className="text-red-700">
//                       Keep these numbers handy during your stay in {travelPlan.travel_details.destination}.
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="p-6">
//                     {travelPlan.emergency ? (
//                       <div className="space-y-8">
//                         {/* Numbers Grid */}
//                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                           <div className="text-center p-4 bg-slate-50 rounded-lg border">
//                             <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Police</p>
//                             <p className="text-3xl font-bold text-slate-900">{travelPlan.emergency.police || "N/A"}</p>
//                           </div>
//                           <div className="text-center p-4 bg-slate-50 rounded-lg border">
//                             <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Ambulance</p>
//                             <p className="text-3xl font-bold text-red-600">{travelPlan.emergency.ambulance || "N/A"}</p>
//                           </div>
//                           <div className="text-center p-4 bg-slate-50 rounded-lg border">
//                             <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Fire</p>
//                             <p className="text-3xl font-bold text-orange-600">{travelPlan.emergency.fire || "N/A"}</p>
//                           </div>
//                           <div className="text-center p-4 bg-slate-50 rounded-lg border">
//                             <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Tourist Helpline</p>
//                             <p className="text-xl font-bold text-blue-600 mt-1">{travelPlan.emergency.tourist_helpline || "N/A"}</p>
//                           </div>
//                         </div>

//                         {/* General Advice */}
//                         {travelPlan.emergency.general_advice && (
//                           <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-start gap-3">
//                             <span className="text-yellow-600 text-xl">⚠️</span>
//                             <div>
//                               <h4 className="font-semibold text-yellow-900 mb-1">Safety Advisory</h4>
//                               <p className="text-yellow-800 text-sm">
//                                 {travelPlan.emergency.general_advice}
//                               </p>
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     ) : (
//                       <div className="text-center text-muted-foreground p-4">
//                         Could not load emergency information for this destination.
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>
//               </div>
//             </TabsContent>

//           </Tabs>

//           {/* Action Buttons */}
//           <div className="text-center flex justify-center gap-4 pt-8">
//             <Button
//               onClick={() => {
//                 setTravelPlan(null);
//                 setUserInput("");
//               }}
//               variant="outline"
//             >
//               Plan Another Trip
//             </Button>
//             <Button onClick={() => window.print()} variant="default">
//               Save as PDF
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// "use client";

// import { useState, useRef } from "react";
// import {
//   Loader2,
//   Plane,
//   MapPin,
//   Hotel,
//   UtensilsCrossed,
//   Calendar,
//   Stethoscope,
//   ShieldAlert,
//   PhoneCall,
//   Sparkles,
//   ArrowRight,
//   BadgeCheck,
//   Globe2,
//   Clock3,
//   Star,
//   SunMedium,
//   Mountain,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Badge } from "@/components/ui/badge";

// interface TravelDetails {
//   destination: string;
//   duration: number;
//   budget: number;
//   travelers: number;
//   travel_type: string;
//   interests: string[];
//   overview: string;
// }

// interface Place {
//   name: string;
//   description: string;
//   category: string;
//   location: string;
//   how_to_reach: string;
//   best_time: string;
//   duration: string;
//   entry_fee: string;
//   rating: number;
//   tips: string;
//   image_url: string;
//   maps_link: string;
// }

// interface Restaurant {
//   name: string;
//   cuisine: string;
//   description: string;
//   budget_level: string;
//   avg_cost_per_person: string;
//   location: string;
//   rating: number;
//   specialties: string[];
//   atmosphere: string;
//   best_time: string;
//   reservation_needed: boolean;
//   image_url: string;
//   maps_link: string;
// }

// interface Flight {
//   airline: string;
//   route: string;
//   departure: string;
//   arrival: string;
//   duration: string;
//   price: string;
//   class: string;
//   booking_tip: string;
//   image_url: string;
// }

// interface Hotel {
//   name: string;
//   category: string;
//   description: string;
//   location: string;
//   price_per_night: string;
//   total_estimated: string;
//   rating: number;
//   amenities: string[];
//   room_type: string;
//   proximity: string;
//   booking_tip: string;
//   image_url: string;
//   maps_link: string;
// }

// interface Service {
//   name: string;
//   type: string;
//   description: string;
//   location: string;
//   operating_hours: string;
//   contact_info: string;
//   coordinates: string;
//   maps_link: string;
// }

// interface Emergency {
//   police: string;
//   ambulance: string;
//   fire: string;
//   tourist_helpline: string;
//   general_advice: string;
// }

// interface Activity {
//   time: string;
//   activity: string;
//   description: string;
//   location: string;
//   duration: string;
//   cost: string;
// }

// interface Itinerary {
//   day: number;
//   title: string;
//   activities: Activity[];
//   meals: {
//     breakfast: string;
//     lunch: string;
//     dinner: string;
//   };
//   estimated_cost: string;
//   tips: string;
// }

// interface TravelPlan {
//   travel_details: TravelDetails;
//   places: Place[];
//   flights: Flight[];
//   restaurants: Restaurant[];
//   hotels: Hotel[];
//   services?: Service[];
//   emergency?: Emergency;
//   itinerary: Itinerary[];
//   budget_breakdown: {
//     accommodation: number;
//     food: number;
//     activities: number;
//     transportation: number;
//     miscellaneous: number;
//     total_estimated: number;
//     user_budget: number;
//     remaining: number;
//     within_budget: boolean;
//   };
// }

// const quickPrompts = [
//   "Paris romantic 5-day trip for 2",
//   "Tokyo cultural and food trip",
//   "Dubai luxury weekend getaway",
//   "Goa beach holiday with friends",
//   "Udaipur heritage trip for family",
//   "Singapore city tour and shopping",
// ];

// export default function Home() {
//   const [userInput, setUserInput] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
//   const [error, setError] = useState("");
//   const [listening, setListening] = useState(false);
//   const recognitionRef = useRef<any>(null);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setTravelPlan(null);

//     try {
//       const response = await fetch("http://127.0.0.1:5000/api/plan_travel", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ user_input: userInput }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Failed to create travel plan");
//       }

//       setTravelPlan(data);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An error occurred");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const startListening = () => {
//     const SpeechRecognition =
//       (window as any).SpeechRecognition ||
//       (window as any).webkitSpeechRecognition;

//     if (!SpeechRecognition) {
//       alert("Speech Recognition not supported");
//       return;
//     }

//     const recognition = new SpeechRecognition();
//     recognition.lang = "en-US";
//     recognition.continuous = false;

//     recognition.onstart = () => setListening(true);
//     recognition.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       setUserInput(transcript);
//     };
//     recognition.onend = () => setListening(false);

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   const stopListening = () => {
//     recognitionRef.current?.stop();
//     setListening(false);
//   };

//   const cardClass =
//     "rounded-[28px] border border-white/70 bg-white/75 shadow-[0_20px_80px_rgba(14,165,233,0.12)] backdrop-blur-xl";

//   const StatCard = ({
//     label,
//     value,
//     icon: Icon,
//     tone = "text-sky-600",
//   }: {
//     label: string;
//     value: string | number;
//     icon: any;
//     tone?: string;
//   }) => (
//     <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm">
//       <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
//         <Icon className={`h-4 w-4 ${tone}`} />
//         <span>{label}</span>
//       </div>
//       <div className="text-2xl font-black tracking-tight text-slate-900">
//         {value}
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-[linear-gradient(180deg,#eff8ff_0%,#f8fbff_22%,#ffffff_52%,#f7fbff_100%)] text-slate-900">
//       <div className="pointer-events-none fixed inset-0 overflow-hidden">
//         <div className="absolute -left-24 top-8 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl" />
//         <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
//         <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-300/15 blur-3xl" />
//       </div>

//       <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
//         <header className="mb-10 flex items-center justify-between gap-4">
//           <div className="flex items-center gap-4">
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 text-white shadow-lg shadow-sky-200">
//               <Plane className="h-7 w-7" />
//             </div>
//             <div>
//               <div className="flex items-center gap-2">
//                 <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
//                   AI Travel Planner
//                 </h1>
//                 <Badge className="rounded-full bg-sky-100 text-sky-700 hover:bg-sky-100">
//                   Bright Trip Mode
//                 </Badge>
//               </div>
//               <p className="mt-1 text-sm text-slate-600 sm:text-base">
//                 Plan flights, places, dining, hotels, services, and emergency help in one elegant dashboard.
//               </p>
//             </div>
//           </div>

//           <Button
//             variant="secondary"
//             onClick={() => (window.location.href = "/elderly")}
//             className="rounded-full border border-sky-200 bg-white/80 px-5 py-6 text-slate-800 shadow-sm backdrop-blur"
//           >
//             👴 Elderly Mode
//           </Button>
//         </header>

//         {!travelPlan && (
//           <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
//             <div className="space-y-6">
//               <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur">
//                 <Sparkles className="h-4 w-4" />
//                 Beautiful planning in seconds
//               </div>

//               <div className="space-y-4">
//                 <h2 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight text-slate-900 sm:text-6xl">
//                   Create your dream trip with a bright, modern travel experience.
//                 </h2>
//                 <p className="max-w-2xl text-lg leading-8 text-slate-600">
//                   Tell the planner where you want to go, how long you want to stay, and what you love.
//                   It will organize flights, hotels, attractions, food, services, and safety details into one polished itinerary.
//                 </p>
//               </div>

//               <div className="flex flex-wrap gap-3">
//                 {[
//                   { text: "Flights", icon: Plane },
//                   { text: "Hotels", icon: Hotel },
//                   { text: "Dining", icon: UtensilsCrossed },
//                   { text: "Safety", icon: ShieldAlert },
//                   { text: "Services", icon: Stethoscope },
//                 ].map((item) => (
//                   <div
//                     key={item.text}
//                     className="flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur"
//                   >
//                     <item.icon className="h-4 w-4 text-sky-600" />
//                     {item.text}
//                   </div>
//                 ))}
//               </div>

//               <div className="grid gap-4 sm:grid-cols-3">
//                 <StatCard label="Best for" value="Travel ideas" icon={Globe2} />
//                 <StatCard label="Style" value="Bright & modern" icon={SunMedium} />
//                 <StatCard label="Coverage" value="End-to-end" icon={BadgeCheck} />
//               </div>
//             </div>

//             <Card className={`${cardClass} overflow-hidden`}>
//               <div className="bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 p-6 text-white">
//                 <div className="flex items-center gap-3">
//                   <div className="rounded-2xl bg-white/15 p-3 backdrop-blur">
//                     <Mountain className="h-6 w-6" />
//                   </div>
//                   <div>
//                     <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
//                       Trip Inspiration
//                     </p>
//                     <h3 className="text-2xl font-black">Plan with one prompt</h3>
//                   </div>
//                 </div>
//                 <p className="mt-4 max-w-md text-sm leading-6 text-white/90">
//                   Use the input box to describe your trip, then let the planner build a polished travel dashboard automatically.
//                 </p>
//               </div>

//               <CardContent className="space-y-5 p-6">
//                 <div className="grid gap-3 sm:grid-cols-2">
//                   <div className="rounded-2xl bg-sky-50 p-4">
//                     <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
//                       Travel themes
//                     </p>
//                     <p className="mt-1 text-sm text-slate-600">
//                       Culture, beaches, food, shopping, adventure, or luxury.
//                     </p>
//                   </div>
//                   <div className="rounded-2xl bg-amber-50 p-4">
//                     <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
//                       Smart output
//                     </p>
//                     <p className="mt-1 text-sm text-slate-600">
//                       Flights, stays, places, meals, services, and emergency contacts.
//                     </p>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <p className="text-sm font-semibold text-slate-700">
//                     Popular prompts
//                   </p>
//                   <div className="flex flex-wrap gap-2">
//                     {quickPrompts.map((prompt) => (
//                       <button
//                         key={prompt}
//                         type="button"
//                         onClick={() => setUserInput(prompt)}
//                         className="rounded-full border border-slate-200 bg-white px-4 py-2 text-left text-sm text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-200 hover:bg-sky-50"
//                       >
//                         {prompt}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </section>
//         )}

//         {!travelPlan && (
//           <Card className={`${cardClass} mx-auto mt-8 max-w-4xl overflow-hidden`}>
//             <CardHeader className="border-b border-slate-200/70 bg-white/60">
//               <CardTitle className="text-2xl font-bold">Describe Your Dream Trip</CardTitle>
//               <CardDescription className="text-base">
//                 Tell us about your destination, duration, budget, travelers, and interests.
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4 p-6">
//               <form onSubmit={handleSubmit} className="space-y-4">
//                 <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
//                   <Textarea
//                     placeholder="e.g., I want to visit Tokyo for 5 days with a budget of $3000. I love anime, temples, sushi, and shopping..."
//                     value={userInput}
//                     onChange={(e) => setUserInput(e.target.value)}
//                     className="min-h-[180px] rounded-3xl border-slate-200 bg-white/90 p-4 text-base shadow-sm focus-visible:ring-sky-400"
//                     required
//                   />

//                   <div className="flex items-start gap-2 lg:flex-col">
//                     {!listening ? (
//                       <Button
//                         type="button"
//                         onClick={startListening}
//                         className="h-12 rounded-2xl bg-slate-900 px-4 text-white hover:bg-slate-800"
//                       >
//                         🎤
//                       </Button>
//                     ) : (
//                       <Button
//                         type="button"
//                         onClick={stopListening}
//                         variant="outline"
//                         className="h-12 rounded-2xl border-red-200 text-red-600 hover:bg-red-50"
//                       >
//                         Stop
//                       </Button>
//                     )}
//                   </div>
//                 </div>

//                 {listening && (
//                   <div className="flex items-center gap-2 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-medium text-sky-700">
//                     <span className="h-2 w-2 animate-pulse rounded-full bg-sky-500" />
//                     Listening... speak your trip details.
//                   </div>
//                 )}

//                 <Button
//                   type="submit"
//                   className="h-14 w-full rounded-2xl bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-600 text-base font-semibold text-white shadow-lg shadow-sky-200 transition hover:scale-[1.01] hover:from-sky-500 hover:via-cyan-500 hover:to-blue-500"
//                   disabled={loading}
//                 >
//                   {loading ? (
//                     <>
//                       <Loader2 className="mr-2 h-5 w-5 animate-spin" />
//                       Generating Your Travel Plan...
//                     </>
//                   ) : (
//                     <>
//                       <Plane className="mr-2 h-5 w-5" />
//                       Generate Travel Plan
//                       <ArrowRight className="ml-2 h-5 w-5" />
//                     </>
//                   )}
//                 </Button>
//               </form>

//               {error && (
//                 <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
//                   {error}
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         )}

//         {travelPlan && (
//           <div className="mt-8 space-y-8">
//             <section className={`${cardClass} overflow-hidden`}>
//               <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
//                 <div className="bg-gradient-to-br from-sky-600 via-cyan-600 to-blue-700 p-8 text-white">
//                   <div className="flex items-center gap-3">
//                     <div className="rounded-2xl bg-white/15 p-3 backdrop-blur">
//                       <Plane className="h-6 w-6" />
//                     </div>
//                     <div>
//                       <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
//                         Your Personalized Travel Plan
//                       </p>
//                       <h2 className="text-3xl font-black sm:text-4xl">
//                         {travelPlan.travel_details.destination}
//                       </h2>
//                     </div>
//                   </div>

//                   <p className="mt-5 max-w-3xl text-base leading-8 text-white/90">
//                     {travelPlan.travel_details.overview}
//                   </p>

//                   <div className="mt-6 flex flex-wrap gap-2">
//                     {travelPlan.travel_details.interests?.map((interest) => (
//                       <Badge
//                         key={interest}
//                         className="rounded-full border-white/20 bg-white/15 px-3 py-1 text-white hover:bg-white/20"
//                       >
//                         {interest}
//                       </Badge>
//                     ))}
//                   </div>
//                 </div>

//                 <div className="grid gap-4 bg-white/70 p-6 sm:grid-cols-2">
//                   <StatCard
//                     label="Duration"
//                     value={`${travelPlan.travel_details.duration} Days`}
//                     icon={Clock3}
//                     tone="text-cyan-600"
//                   />
//                   <StatCard
//                     label="Travelers"
//                     value={travelPlan.travel_details.travelers}
//                     icon={BadgeCheck}
//                     tone="text-emerald-600"
//                   />
//                   <StatCard
//                     label="Budget"
//                     value={`$${travelPlan.travel_details.budget}`}
//                     icon={Star}
//                     tone="text-amber-500"
//                   />
//                   <StatCard
//                     label="Travel Type"
//                     value={travelPlan.travel_details.travel_type}
//                     icon={Globe2}
//                     tone="text-sky-600"
//                   />
//                 </div>
//               </div>
//             </section>

//             {travelPlan.budget_breakdown && (
//               <Card className={cardClass}>
//                 <CardHeader className="border-b border-slate-200/70 bg-white/60">
//                   <CardTitle className="text-2xl font-bold">Budget Breakdown</CardTitle>
//                   <CardDescription className="text-base">
//                     {travelPlan.budget_breakdown.within_budget
//                       ? `You're within budget! ${travelPlan.budget_breakdown.remaining >= 0 ? `$${travelPlan.budget_breakdown.remaining.toFixed(2)} remaining` : ""}`
//                       : `Budget exceeded by $${Math.abs(travelPlan.budget_breakdown.remaining).toFixed(2)}`}
//                   </CardDescription>
//                 </CardHeader>

//                 <CardContent className="p-6">
//                   <div className="grid gap-4 lg:grid-cols-2">
//                     <div className="space-y-3">
//                       <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                         <span className="text-sm font-medium text-slate-600">Accommodation</span>
//                         <span className="font-semibold">
//                           ${travelPlan.budget_breakdown.accommodation.toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                         <span className="text-sm font-medium text-slate-600">Food & Dining</span>
//                         <span className="font-semibold">
//                           ${travelPlan.budget_breakdown.food.toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                         <span className="text-sm font-medium text-slate-600">Activities & Attractions</span>
//                         <span className="font-semibold">
//                           ${travelPlan.budget_breakdown.activities.toFixed(2)}
//                         </span>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                         <span className="text-sm font-medium text-slate-600">Transportation</span>
//                         <span className="font-semibold">
//                           ${travelPlan.budget_breakdown.transportation.toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                         <span className="text-sm font-medium text-slate-600">Miscellaneous</span>
//                         <span className="font-semibold">
//                           ${travelPlan.budget_breakdown.miscellaneous.toFixed(2)}
//                         </span>
//                       </div>
//                       <div className="flex justify-between rounded-2xl bg-gradient-to-r from-sky-50 to-cyan-50 px-4 py-3">
//                         <span className="text-sm font-semibold text-slate-700">Total Estimated Cost</span>
//                         <span className="text-lg font-black text-slate-900">
//                           ${travelPlan.budget_breakdown.total_estimated.toFixed(2)}
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mt-5 grid gap-3 sm:grid-cols-2">
//                     <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
//                       <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
//                         Your Budget
//                       </p>
//                       <p className="mt-1 text-xl font-black text-slate-900">
//                         ${travelPlan.budget_breakdown.user_budget.toFixed(2)}
//                       </p>
//                     </div>
//                     <div
//                       className={`rounded-2xl border px-4 py-3 ${
//                         travelPlan.budget_breakdown.within_budget
//                           ? "border-emerald-200 bg-emerald-50 text-emerald-700"
//                           : "border-red-200 bg-red-50 text-red-700"
//                       }`}
//                     >
//                       <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">
//                         {travelPlan.budget_breakdown.within_budget ? "Remaining" : "Over Budget"}
//                       </p>
//                       <p className="mt-1 text-xl font-black">
//                         {travelPlan.budget_breakdown.within_budget ? "+" : "-"}$
//                         {Math.abs(travelPlan.budget_breakdown.remaining).toFixed(2)}
//                       </p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             )}

//             <Tabs defaultValue="itinerary" className="w-full">
//               <TabsList className="w-full justify-start overflow-x-auto rounded-3xl border border-white/80 bg-white/75 p-2 shadow-sm backdrop-blur-xl">
//                 <TabsTrigger
//                   value="itinerary"
//                   className="shrink-0 rounded-2xl px-5 py-3 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
//                 >
//                   <Calendar className="mr-2 h-4 w-4" />
//                   Itinerary
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="flights"
//                   className="shrink-0 rounded-2xl px-5 py-3 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
//                 >
//                   <Plane className="mr-2 h-4 w-4" />
//                   Flights ({travelPlan.flights?.length || 0})
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="places"
//                   className="shrink-0 rounded-2xl px-5 py-3 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
//                 >
//                   <MapPin className="mr-2 h-4 w-4" />
//                   Places ({travelPlan.places?.length || 0})
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="restaurants"
//                   className="shrink-0 rounded-2xl px-5 py-3 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
//                 >
//                   <UtensilsCrossed className="mr-2 h-4 w-4" />
//                   Dining ({travelPlan.restaurants?.length || 0})
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="hotels"
//                   className="shrink-0 rounded-2xl px-5 py-3 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
//                 >
//                   <Hotel className="mr-2 h-4 w-4" />
//                   Hotels ({travelPlan.hotels?.length || 0})
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="services"
//                   className="shrink-0 rounded-2xl px-5 py-3 data-[state=active]:bg-sky-600 data-[state=active]:text-white"
//                 >
//                   <Stethoscope className="mr-2 h-4 w-4" />
//                   Services
//                 </TabsTrigger>
//                 <TabsTrigger
//                   value="emergency"
//                   className="shrink-0 rounded-2xl px-5 py-3 text-red-600 data-[state=active]:bg-red-600 data-[state=active]:text-white"
//                 >
//                   <ShieldAlert className="mr-2 h-4 w-4" />
//                   Emergency
//                 </TabsTrigger>
//               </TabsList>

//               <TabsContent value="itinerary" className="mt-6 space-y-4">
//                 {travelPlan.itinerary.map((day) => (
//                   <Card key={day.day} className={cardClass}>
//                     <CardHeader className="border-b border-slate-200/70 bg-white/60">
//                       <CardTitle className="text-2xl font-bold">
//                         Day {day.day}: {day.title}
//                       </CardTitle>
//                       <CardDescription className="text-base">
//                         Estimated Cost: {day.estimated_cost}
//                       </CardDescription>
//                     </CardHeader>
//                     <CardContent className="space-y-5 p-6">
//                       {day.activities.map((activity, idx) => (
//                         <div key={idx} className="border-l-2 border-sky-300 pl-4">
//                           <div className="flex gap-3">
//                             <Badge
//                               variant="outline"
//                               className="rounded-full border-sky-200 bg-sky-50 text-sky-700"
//                             >
//                               {activity.time}
//                             </Badge>
//                             <div className="flex-1">
//                               <h4 className="text-lg font-semibold text-slate-900">
//                                 {activity.activity}
//                               </h4>
//                               <p className="mt-1 text-sm leading-6 text-slate-600">
//                                 {activity.description}
//                               </p>
//                               <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-500">
//                                 <span>{activity.location}</span>
//                                 <span>{activity.duration}</span>
//                                 <span>{activity.cost}</span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       ))}

//                       <div className="grid gap-3 border-t border-slate-200 pt-5 md:grid-cols-3">
//                         <div className="rounded-2xl bg-sky-50 p-4">
//                           <p className="text-sm font-semibold text-slate-900">Breakfast</p>
//                           <p className="mt-1 text-sm text-slate-600">{day.meals.breakfast}</p>
//                         </div>
//                         <div className="rounded-2xl bg-amber-50 p-4">
//                           <p className="text-sm font-semibold text-slate-900">Lunch</p>
//                           <p className="mt-1 text-sm text-slate-600">{day.meals.lunch}</p>
//                         </div>
//                         <div className="rounded-2xl bg-emerald-50 p-4">
//                           <p className="text-sm font-semibold text-slate-900">Dinner</p>
//                           <p className="mt-1 text-sm text-slate-600">{day.meals.dinner}</p>
//                         </div>
//                       </div>

//                       {day.tips && (
//                         <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
//                           <p className="text-sm font-semibold text-slate-900">Tips for the Day</p>
//                           <p className="mt-1 text-sm leading-6 text-slate-600">{day.tips}</p>
//                         </div>
//                       )}
//                     </CardContent>
//                   </Card>
//                 ))}
//               </TabsContent>

//               <TabsContent value="flights" className="mt-6">
//                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   {travelPlan.flights?.map((flight, idx) => (
//                     <Card key={idx} className={`${cardClass} overflow-hidden`}>
//                       <div className="relative h-52">
//                         <img
//                           src={flight.image_url}
//                           alt={flight.airline}
//                           className="h-full w-full object-cover"
//                           onError={(e) => {
//                             e.currentTarget.src =
//                               "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80";
//                           }}
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
//                         <div className="absolute bottom-4 left-4 right-4">
//                           <Badge className="rounded-full bg-white/15 text-white backdrop-blur">
//                             Flight Option
//                           </Badge>
//                         </div>
//                       </div>
//                       <CardHeader>
//                         <CardTitle className="text-xl">{flight.airline}</CardTitle>
//                         <CardDescription className="text-base">{flight.route}</CardDescription>
//                       </CardHeader>
//                       <CardContent className="space-y-3 p-6 pt-0 text-sm">
//                         <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                           <span className="text-slate-600">Departure</span>
//                           <span className="font-semibold">{flight.departure}</span>
//                         </div>
//                         <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                           <span className="text-slate-600">Arrival</span>
//                           <span className="font-semibold">{flight.arrival}</span>
//                         </div>
//                         <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                           <span className="text-slate-600">Duration</span>
//                           <span className="font-semibold">{flight.duration}</span>
//                         </div>
//                         <div className="flex justify-between rounded-2xl bg-gradient-to-r from-sky-50 to-cyan-50 px-4 py-3">
//                           <span className="text-slate-600">Price</span>
//                           <span className="font-black text-slate-900">{flight.price}</span>
//                         </div>
//                         <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-xs leading-6 text-slate-600">
//                           💡 {flight.booking_tip}
//                         </div>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </TabsContent>

//               <TabsContent value="places" className="mt-6">
//                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   {travelPlan.places.map((place, idx) => (
//                     <Card key={idx} className={`${cardClass} overflow-hidden`}>
//                       <div className="relative h-52">
//                         <img
//                           src={place.image_url}
//                           alt={place.name}
//                           className="h-full w-full object-cover"
//                           onError={(e) => {
//                             e.currentTarget.src =
//                               "https://images.unsplash.com/photo-1488646953014-c8cb21422703?auto=format&fit=crop&w=800&q=80";
//                           }}
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
//                         <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
//                           <Badge className="rounded-full bg-white/15 text-white backdrop-blur">
//                             {place.category}
//                           </Badge>
//                           <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
//                             <Star className="h-4 w-4 fill-current text-amber-300" />
//                             <span className="text-sm font-semibold">{place.rating}/5.0</span>
//                           </div>
//                         </div>
//                       </div>
//                       <CardHeader>
//                         <CardTitle className="text-xl">{place.name}</CardTitle>
//                         <CardDescription className="text-base">
//                           {place.location}
//                         </CardDescription>
//                       </CardHeader>
//                       <CardContent className="space-y-4 p-6 pt-0">
//                         <p className="text-sm leading-6 text-slate-600">{place.description}</p>
//                         <div className="space-y-2 text-sm">
//                           <div className="flex items-start gap-2 rounded-2xl bg-slate-50 px-4 py-3">
//                             <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
//                             <span>{place.location}</span>
//                           </div>
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Best Time</span>
//                             <span className="font-semibold">{place.best_time}</span>
//                           </div>
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Entry Fee</span>
//                             <span className="font-semibold">{place.entry_fee}</span>
//                           </div>
//                         </div>
//                         {place.tips && (
//                           <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm text-slate-600">
//                             <span className="font-semibold text-slate-900">Tip:</span> {place.tips}
//                           </div>
//                         )}
//                         <a
//                           href={place.maps_link}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="block"
//                         >
//                           <Button className="h-12 w-full rounded-2xl bg-slate-900 text-white hover:bg-slate-800" size="sm">
//                             View on Maps
//                           </Button>
//                         </a>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </TabsContent>

//               <TabsContent value="restaurants" className="mt-6">
//                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   {travelPlan.restaurants.map((restaurant, idx) => (
//                     <Card key={idx} className={`${cardClass} overflow-hidden`}>
//                       <div className="relative h-52">
//                         <img
//                           src={restaurant.image_url}
//                           alt={restaurant.name}
//                           className="h-full w-full object-cover"
//                           onError={(e) => {
//                             e.currentTarget.src =
//                               "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80";
//                           }}
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
//                         <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
//                           <Badge className="rounded-full bg-white/15 text-white backdrop-blur">
//                             {restaurant.budget_level}
//                           </Badge>
//                           <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
//                             <Star className="h-4 w-4 fill-current text-amber-300" />
//                             <span className="text-sm font-semibold">{restaurant.rating}/5.0</span>
//                           </div>
//                         </div>
//                       </div>
//                       <CardHeader>
//                         <CardTitle className="text-xl">{restaurant.name}</CardTitle>
//                         <CardDescription className="text-base">
//                           {restaurant.cuisine} • {restaurant.location}
//                         </CardDescription>
//                       </CardHeader>
//                       <CardContent className="space-y-4 p-6 pt-0">
//                         <p className="text-sm leading-6 text-slate-600">{restaurant.description}</p>
//                         <div className="space-y-2 text-sm">
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Price</span>
//                             <span className="font-semibold">{restaurant.avg_cost_per_person}</span>
//                           </div>
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Atmosphere</span>
//                             <span className="font-semibold">{restaurant.atmosphere}</span>
//                           </div>
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Best Time</span>
//                             <span className="font-semibold">{restaurant.best_time}</span>
//                           </div>
//                         </div>

//                         <div>
//                           <p className="mb-2 text-sm font-semibold text-slate-900">Must Try</p>
//                           <div className="flex flex-wrap gap-2">
//                             {restaurant.specialties.map((item, i) => (
//                               <Badge
//                                 key={i}
//                                 variant="secondary"
//                                 className="rounded-full bg-slate-100 px-3 py-1 text-slate-700"
//                               >
//                                 {item}
//                               </Badge>
//                             ))}
//                           </div>
//                         </div>

//                         {restaurant.reservation_needed && (
//                           <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-700">
//                             Reservation recommended
//                           </div>
//                         )}

//                         <a
//                           href={restaurant.maps_link}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="block"
//                         >
//                           <Button className="h-12 w-full rounded-2xl bg-slate-900 text-white hover:bg-slate-800" size="sm">
//                             View on Maps
//                           </Button>
//                         </a>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </TabsContent>

//               <TabsContent value="hotels" className="mt-6">
//                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   {travelPlan.hotels.map((hotel, idx) => (
//                     <Card key={idx} className={`${cardClass} overflow-hidden`}>
//                       <div className="relative h-52">
//                         <img
//                           src={hotel.image_url}
//                           alt={hotel.name}
//                           className="h-full w-full object-cover"
//                           onError={(e) => {
//                             e.currentTarget.src =
//                               "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80";
//                           }}
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
//                         <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
//                           <Badge className="rounded-full bg-white/15 text-white backdrop-blur">
//                             {hotel.category}
//                           </Badge>
//                           <div className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-white backdrop-blur">
//                             <Star className="h-4 w-4 fill-current text-amber-300" />
//                             <span className="text-sm font-semibold">{hotel.rating}/5.0</span>
//                           </div>
//                         </div>
//                       </div>
//                       <CardHeader>
//                         <CardTitle className="text-xl">{hotel.name}</CardTitle>
//                         <CardDescription className="text-base">
//                           {hotel.location}
//                         </CardDescription>
//                       </CardHeader>
//                       <CardContent className="space-y-4 p-6 pt-0">
//                         <p className="text-sm leading-6 text-slate-600">{hotel.description}</p>
//                         <div className="space-y-2 text-sm">
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Per Night</span>
//                             <span className="font-semibold">{hotel.price_per_night}</span>
//                           </div>
//                           <div className="flex justify-between rounded-2xl bg-gradient-to-r from-sky-50 to-cyan-50 px-4 py-3">
//                             <span className="text-slate-600">Total</span>
//                             <span className="font-black text-slate-900">{hotel.total_estimated}</span>
//                           </div>
//                           <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
//                             <span className="text-slate-600">Room</span>
//                             <span className="font-semibold">{hotel.room_type}</span>
//                           </div>
//                           <div className="flex items-start gap-2 rounded-2xl bg-slate-50 px-4 py-3">
//                             <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
//                             <span className="text-xs text-slate-600">{hotel.proximity}</span>
//                           </div>
//                         </div>

//                         <div>
//                           <p className="mb-2 text-sm font-semibold text-slate-900">Amenities</p>
//                           <div className="flex flex-wrap gap-2">
//                             {hotel.amenities.slice(0, 6).map((amenity, i) => (
//                               <Badge
//                                 key={i}
//                                 variant="secondary"
//                                 className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700"
//                               >
//                                 {amenity}
//                               </Badge>
//                             ))}
//                           </div>
//                         </div>

//                         {hotel.booking_tip && (
//                           <div className="rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-xs leading-6 text-slate-600">
//                             <span className="font-semibold text-slate-900">Tip:</span> {hotel.booking_tip}
//                           </div>
//                         )}

//                         <a
//                           href={hotel.maps_link}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="block"
//                         >
//                           <Button className="h-12 w-full rounded-2xl bg-slate-900 text-white hover:bg-slate-800" size="sm">
//                             View on Maps
//                           </Button>
//                         </a>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               </TabsContent>

//               <TabsContent value="services" className="mt-6">
//                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   {travelPlan.services?.map((service, idx) => (
//                     <Card key={idx} className={cardClass}>
//                       <CardHeader className="border-b border-slate-200/70 bg-white/60">
//                         <div className="flex items-start justify-between gap-2">
//                           <CardTitle className="text-xl">{service.name}</CardTitle>
//                           <Badge className="rounded-full bg-sky-100 text-sky-700 hover:bg-sky-100">
//                             {service.type}
//                           </Badge>
//                         </div>
//                       </CardHeader>
//                       <CardContent className="space-y-4 p-6">
//                         <p className="text-sm leading-6 text-slate-600">{service.description}</p>
//                         <div className="space-y-2 text-sm">
//                           <div className="flex items-start gap-2 rounded-2xl bg-slate-50 px-4 py-3">
//                             <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
//                             <span>{service.location}</span>
//                           </div>
//                           <div className="flex items-start gap-2 rounded-2xl bg-slate-50 px-4 py-3">
//                             <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
//                             <span className="font-medium">{service.operating_hours}</span>
//                           </div>
//                           <div className="flex items-start gap-2 rounded-2xl bg-slate-50 px-4 py-3">
//                             <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
//                             <span>{service.contact_info}</span>
//                           </div>
//                         </div>

//                         <a
//                           href={service.maps_link}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="block"
//                         >
//                           <Button className="h-12 w-full rounded-2xl bg-slate-900 text-white hover:bg-slate-800" size="sm">
//                             Directions
//                           </Button>
//                         </a>
//                       </CardContent>
//                     </Card>
//                   ))}

//                   {(!travelPlan.services || travelPlan.services.length === 0) && (
//                     <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-slate-500 shadow-sm backdrop-blur">
//                       No service information found for this destination.
//                     </div>
//                   )}
//                 </div>
//               </TabsContent>

//               <TabsContent value="emergency" className="mt-6">
//                 <div className="mx-auto max-w-4xl">
//                   <Card className="overflow-hidden rounded-[28px] border border-red-200 bg-white/80 shadow-[0_20px_80px_rgba(239,68,68,0.12)] backdrop-blur-xl">
//                     <CardHeader className="border-b border-red-100 bg-red-50 px-6 py-5">
//                       <div className="flex items-center gap-3">
//                         <div className="rounded-2xl bg-red-600 p-3 text-white shadow-lg shadow-red-200">
//                           <ShieldAlert className="h-6 w-6" />
//                         </div>
//                         <div>
//                           <CardTitle className="text-2xl font-black text-red-900">
//                             Emergency Contacts & Safety
//                           </CardTitle>
//                           <CardDescription className="text-red-700">
//                             Keep these numbers handy during your stay in {travelPlan.travel_details.destination}.
//                           </CardDescription>
//                         </div>
//                       </div>
//                     </CardHeader>

//                     <CardContent className="p-6">
//                       {travelPlan.emergency ? (
//                         <div className="space-y-6">
//                           <div className="grid gap-4 md:grid-cols-4">
//                             <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
//                               <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
//                                 Police
//                               </p>
//                               <p className="mt-2 text-3xl font-black text-slate-900">
//                                 {travelPlan.emergency.police || "N/A"}
//                               </p>
//                             </div>
//                             <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
//                               <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
//                                 Ambulance
//                               </p>
//                               <p className="mt-2 text-3xl font-black text-red-600">
//                                 {travelPlan.emergency.ambulance || "N/A"}
//                               </p>
//                             </div>
//                             <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
//                               <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
//                                 Fire
//                               </p>
//                               <p className="mt-2 text-3xl font-black text-orange-600">
//                                 {travelPlan.emergency.fire || "N/A"}
//                               </p>
//                             </div>
//                             <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-center">
//                               <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
//                                 Tourist Helpline
//                               </p>
//                               <p className="mt-2 text-xl font-black text-blue-600">
//                                 {travelPlan.emergency.tourist_helpline || "N/A"}
//                               </p>
//                             </div>
//                           </div>

//                           {travelPlan.emergency.general_advice && (
//                             <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
//                               <div className="flex items-start gap-3">
//                                 <div className="rounded-2xl bg-amber-500 p-2 text-white">
//                                   <ShieldAlert className="h-5 w-5" />
//                                 </div>
//                                 <div>
//                                   <h4 className="text-lg font-bold text-amber-900">
//                                     Safety Advisory
//                                   </h4>
//                                   <p className="mt-1 text-sm leading-6 text-amber-800">
//                                     {travelPlan.emergency.general_advice}
//                                   </p>
//                                 </div>
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       ) : (
//                         <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
//                           Could not load emergency information for this destination.
//                         </div>
//                       )}
//                     </CardContent>
//                   </Card>
//                 </div>
//               </TabsContent>
//             </Tabs>

//             <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
//               <Button
//                 onClick={() => {
//                   setTravelPlan(null);
//                   setUserInput("");
//                 }}
//                 variant="outline"
//                 className="h-12 rounded-2xl border-slate-300 bg-white/80 px-6"
//               >
//                 Plan Another Trip
//               </Button>
//               <Button
//                 onClick={() => window.print()}
//                 className="h-12 rounded-2xl bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-600 px-6 text-white shadow-lg shadow-sky-200 hover:from-sky-500 hover:via-cyan-500 hover:to-blue-500"
//               >
//                 Save as PDF
//               </Button>
//             </div>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }


"use client";

import { useState, useRef } from "react";
import {
  Loader2,
  Plane,
  MapPin,
  Hotel as HotelIcon,
  UtensilsCrossed,
  Calendar,
  Stethoscope,
  ShieldAlert,
  PhoneCall,
  Sparkles,
  ArrowRight,
  BadgeCheck,
  Globe2,
  Clock3,
  Star,
  SunMedium,
  Mountain,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TravelDetails {
  destination: string;
  duration: number;
  budget: number;
  travelers: number;
  travel_type: string;
  interests: string[];
  overview: string;
}

interface Place {
  name: string;
  description: string;
  category: string;
  location: string;
  how_to_reach: string;
  best_time: string;
  duration: string;
  entry_fee: string;
  rating: number;
  tips: string;
  image_url: string;
  maps_link: string;
}

interface Restaurant {
  name: string;
  cuisine: string;
  description: string;
  budget_level: string;
  avg_cost_per_person: string;
  location: string;
  rating: number;
  specialties: string[];
  atmosphere: string;
  best_time: string;
  reservation_needed: boolean;
  image_url: string;
  maps_link: string;
}

interface Flight {
  airline: string;
  route: string;
  departure: string;
  arrival: string;
  duration: string;
  price: string;
  class: string;
  booking_tip: string;
  image_url: string;
}

interface Hotel {
  name: string;
  category: string;
  description: string;
  location: string;
  price_per_night: string;
  total_estimated: string;
  rating: number;
  amenities: string[];
  room_type: string;
  proximity: string;
  booking_tip: string;
  image_url: string;
  maps_link: string;
}

interface Service {
  name: string;
  type: string;
  description: string;
  location: string;
  operating_hours: string;
  contact_info: string;
  coordinates: string;
  maps_link: string;
}

interface Emergency {
  police: string;
  ambulance: string;
  fire: string;
  tourist_helpline: string;
  general_advice: string;
}

interface Activity {
  time: string;
  activity: string;
  description: string;
  location: string;
  duration: string;
  cost: string;
}

interface Itinerary {
  day: number;
  title: string;
  activities: Activity[];
  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
  };
  estimated_cost: string;
  tips: string;
}

interface TravelPlan {
  travel_details: TravelDetails;
  places: Place[];
  flights: Flight[];
  restaurants: Restaurant[];
  hotels: Hotel[];
  services?: Service[];
  emergency?: Emergency;
  itinerary: Itinerary[];
  budget_breakdown: {
    accommodation: number;
    food: number;
    activities: number;
    transportation: number;
    miscellaneous: number;
    total_estimated: number;
    user_budget: number;
    remaining: number;
    within_budget: boolean;
  };
}

const quickPrompts = [
  "Paris romantic 5-day trip for 2",
  "Tokyo cultural and food trip",
  "Dubai luxury weekend getaway",
  "Goa beach holiday with friends",
  "Udaipur heritage trip for family",
  "Singapore city tour and shopping",
];

export default function Home() {
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [travelPlan, setTravelPlan] = useState<TravelPlan | null>(null);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTravelPlan(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/api/plan_travel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user_input: userInput }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create travel plan");
      }

      setTravelPlan(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;

    recognition.onstart = () => setListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setUserInput(transcript);
    };
    recognition.onend = () => setListening(false);

    recognition.start();
    recognitionRef.current = recognition;
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const cardClass =
    "rounded-[28px] border border-white/70 bg-white/75 shadow-[0_20px_80px_rgba(14,165,233,0.12)] backdrop-blur-xl";

  const StatCard = ({
    label,
    value,
    icon: Icon,
    tone = "text-sky-600",
  }: {
    label: string;
    value: string | number;
    icon: any;
    tone?: string;
  }) => (
    <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm transition-all hover:shadow-md">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        <Icon className={`h-4 w-4 ${tone}`} />
        <span>{label}</span>
      </div>
      <div className="text-2xl font-black tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );

  const SectionHeader = ({ title, icon: Icon, description }: { title: string, icon: any, description?: string }) => (
    <div className="mb-8 flex items-center gap-5">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-blue-50 text-sky-600 shadow-inner border border-sky-100">
        <Icon className="h-7 w-7" />
      </div>
      <div>
        <h2 className="text-3xl font-black tracking-tight text-slate-900">{title}</h2>
        {description && <p className="text-slate-500 mt-1">{description}</p>}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#eff8ff_0%,#f8fbff_22%,#ffffff_52%,#f7fbff_100%)] text-slate-900 font-sans selection:bg-sky-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 top-8 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 text-white shadow-xl shadow-sky-200/50">
              <Plane className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                  Travel Buddy
                </h1>
                <Badge className="rounded-full bg-sky-100 text-sky-700 hover:bg-sky-100 px-3 py-1 text-xs">
                  Bright Trip Mode
                </Badge>
              </div>
              <p className="mt-1.5 text-slate-600 font-medium">
                Your entire journey, beautifully mapped out.
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            onClick={() => (window.location.href = "/elderly")}
            className="rounded-full border border-sky-200 bg-white/80 px-6 py-6 text-slate-800 shadow-sm backdrop-blur transition-transform hover:scale-105"
          >
            👴 Switch to Elderly Mode
          </Button>
        </header>

        {!travelPlan && (
          <div className="space-y-12">
            <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-bold text-sky-700 shadow-sm backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  Planning reimagined
                </div>

                <div className="space-y-6">
                  <h2 className="max-w-2xl text-5xl font-black leading-[1.1] tracking-tight text-slate-900 sm:text-6xl">
                    Design your dream trip in seconds.
                  </h2>
                  <p className="max-w-xl text-lg leading-relaxed text-slate-600">
                    Just tell us where you're heading and what you love. We'll instantly craft a stunning, scrollable itinerary packed with curated flights, stays, dining, and activities.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  {[
                    { text: "Flights", icon: Plane },
                    { text: "Hotels", icon: HotelIcon },
                    { text: "Dining", icon: UtensilsCrossed },
                    { text: "Safety", icon: ShieldAlert },
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-2 rounded-xl border border-slate-200/60 bg-white/60 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur"
                    >
                      <item.icon className="h-4 w-4 text-sky-600" />
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>

              <Card className={`${cardClass} overflow-hidden border-0 shadow-2xl shadow-sky-900/5`}>
                <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Globe2 className="w-32 h-32" />
                  </div>
                  <div className="relative z-10">
                    <p className="text-sm font-bold uppercase tracking-widest text-sky-400 mb-2">
                      Start Here
                    </p>
                    <h3 className="text-3xl font-black leading-tight">Where to next?</h3>
                    <p className="mt-4 text-slate-300 leading-relaxed max-w-sm">
                      Describe your ideal getaway. Be as specific or as vague as you like.
                    </p>
                  </div>
                </div>

                <CardContent className="p-8 space-y-6 bg-white/95">
                  <div className="space-y-4">
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      Try a quick prompt:
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => {
                            setUserInput(prompt);
                            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                          }}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-left text-sm font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 hover:shadow-sm"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            <Card className={`${cardClass} mx-auto max-w-4xl overflow-hidden border-sky-100 shadow-xl shadow-sky-100/50`}>
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-lg font-bold text-slate-900">Your Travel Prompt</label>
                    <div className="relative">
                      <Textarea
                        placeholder="e.g., I want to visit Tokyo for 5 days with a budget of $3000. I love anime, temples, sushi, and shopping..."
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        className="min-h-[160px] rounded-2xl border-slate-200 bg-slate-50/50 p-5 text-lg shadow-inner focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:bg-white transition-all resize-none"
                        required
                      />
                      <div className="absolute bottom-4 right-4 flex gap-2">
                        {!listening ? (
                          <Button
                            type="button"
                            onClick={startListening}
                            variant="secondary"
                            className="rounded-xl bg-white shadow-sm hover:bg-slate-50 text-slate-700 font-semibold"
                          >
                            🎤 Dictate
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            onClick={stopListening}
                            variant="destructive"
                            className="rounded-xl font-semibold shadow-sm animate-pulse"
                          >
                            Stop Listening
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {listening && (
                    <div className="flex items-center gap-3 rounded-xl bg-sky-50 p-4 text-sm font-medium text-sky-700 border border-sky-100">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-sky-500"></span>
                      </span>
                      Listening... speak your trip details clearly.
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="h-16 w-full rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 text-lg font-bold text-white shadow-xl shadow-sky-200/50 transition-all hover:scale-[1.02] hover:shadow-sky-300/50"
                    disabled={loading || !userInput.trim()}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                        Designing Your Blueprint...
                      </>
                    ) : (
                      <>
                        <Plane className="mr-3 h-6 w-6" />
                        Generate Complete Travel Plan
                        <ArrowRight className="ml-3 h-6 w-6" />
                      </>
                    )}
                  </Button>
                </form>

                {error && (
                  <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700 flex items-center gap-3">
                    <ShieldAlert className="h-5 w-5" />
                    <span className="font-medium">{error}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {travelPlan && (
          <div className="mt-4 space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* STICKY NAVIGATION */}
            <div className="sticky top-4 z-50 mx-auto max-w-fit rounded-full border border-slate-200/60 bg-white/80 px-2 py-2 shadow-lg backdrop-blur-xl hidden md:flex gap-1">
              {[
                { label: "Overview", href: "#overview", icon: Globe2 },
                { label: "Itinerary", href: "#itinerary", icon: Calendar },
                { label: "Flights", href: "#flights", icon: Plane },
                { label: "Places", href: "#places", icon: MapPin },
                { label: "Dining", href: "#dining", icon: UtensilsCrossed },
                { label: "Hotels", href: "#hotels", icon: HotelIcon },
                { label: "Safety", href: "#safety", icon: ShieldAlert },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </a>
              ))}
            </div>

            {/* 1. OVERVIEW & BUDGET */}
            <section id="overview" className="scroll-mt-24 space-y-8">
              <div className={`${cardClass} overflow-hidden shadow-2xl shadow-sky-100/40 border-0`}>
                <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
                  <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-10 text-white flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
                      <Globe2 className="w-64 h-64" />
                    </div>
                    <div className="relative z-10">
                      <Badge className="rounded-full bg-sky-500/20 text-sky-300 border-sky-400/30 mb-6 px-4 py-1.5 backdrop-blur-md">
                        Your Personalized Blueprint
                      </Badge>
                      <h2 className="text-5xl font-black mb-6 leading-tight">
                        {travelPlan.travel_details.destination}
                      </h2>
                      <p className="text-lg leading-relaxed text-slate-300 max-w-2xl">
                        {travelPlan.travel_details.overview}
                      </p>
                      
                      <div className="mt-8 flex flex-wrap gap-2.5">
                        {travelPlan.travel_details.interests?.map((interest) => (
                          <span
                            key={interest}
                            className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white border border-white/10 backdrop-blur-sm"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-10 grid grid-cols-2 gap-4 content-center">
                    <StatCard
                      label="Duration"
                      value={`${travelPlan.travel_details.duration} Days`}
                      icon={Clock3}
                      tone="text-cyan-600"
                    />
                    <StatCard
                      label="Travelers"
                      value={travelPlan.travel_details.travelers}
                      icon={BadgeCheck}
                      tone="text-emerald-600"
                    />
                    <StatCard
                      label="Budget"
                      value={`$${travelPlan.travel_details.budget}`}
                      icon={Star}
                      tone="text-amber-500"
                    />
                    <StatCard
                      label="Travel Type"
                      value={travelPlan.travel_details.travel_type}
                      icon={Mountain}
                      tone="text-indigo-600"
                    />
                  </div>
                </div>
              </div>

              {travelPlan.budget_breakdown && (
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className={`lg:col-span-1 rounded-[28px] border p-8 flex flex-col justify-center ${
                    travelPlan.budget_breakdown.within_budget
                      ? "bg-emerald-50 border-emerald-100"
                      : "bg-red-50 border-red-100"
                  }`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 rounded-xl ${travelPlan.budget_breakdown.within_budget ? "bg-emerald-200/50 text-emerald-700" : "bg-red-200/50 text-red-700"}`}>
                        <Star className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">Budget Status</h3>
                    </div>
                    <p className="text-4xl font-black text-slate-900 mb-2">
                      ${travelPlan.budget_breakdown.total_estimated.toFixed(0)}
                    </p>
                    <p className={`text-sm font-bold uppercase tracking-wider ${
                      travelPlan.budget_breakdown.within_budget ? "text-emerald-600" : "text-red-600"
                    }`}>
                      {travelPlan.budget_breakdown.within_budget 
                        ? `Under budget by $${travelPlan.budget_breakdown.remaining.toFixed(0)}` 
                        : `Over budget by $${Math.abs(travelPlan.budget_breakdown.remaining).toFixed(0)}`}
                    </p>
                    <p className="text-slate-500 mt-4 text-sm font-medium">Original Budget: ${travelPlan.budget_breakdown.user_budget}</p>
                  </div>

                  <div className="lg:col-span-2 rounded-[28px] border border-slate-200/60 bg-white p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Estimated Cost Breakdown</h3>
                    <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                      {[
                        { label: 'Accommodation', value: travelPlan.budget_breakdown.accommodation },
                        { label: 'Food & Dining', value: travelPlan.budget_breakdown.food },
                        { label: 'Activities', value: travelPlan.budget_breakdown.activities },
                        { label: 'Transportation', value: travelPlan.budget_breakdown.transportation },
                        { label: 'Miscellaneous', value: travelPlan.budget_breakdown.miscellaneous },
                      ].map(item => (
                        <div key={item.label} className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
                          <span className="text-slate-600 font-medium">{item.label}</span>
                          <span className="font-bold text-slate-900">${item.value.toFixed(0)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>

            <hr className="border-slate-200" />

            {/* 2. ITINERARY */}
            <section id="itinerary" className="scroll-mt-28">
              <SectionHeader 
                title="Daily Itinerary" 
                icon={Calendar} 
                description="Your day-by-day plan optimized for time and experience." 
              />
              <div className="space-y-6">
                {travelPlan.itinerary.map((day) => (
                  <Card key={day.day} className={`${cardClass} border-0 shadow-lg shadow-slate-200/40 overflow-hidden`}>
                    <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white font-black text-xl">
                          {day.day}
                        </div>
                        <div>
                          <CardTitle className="text-2xl font-bold text-slate-900">
                            {day.title}
                          </CardTitle>
                          <CardDescription className="text-slate-500 font-medium mt-1">
                            Estimated Cost: {day.estimated_cost}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 sm:p-8 space-y-8">
                      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                        {day.activities.map((activity, idx) => (
                          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            {/* Timeline Node */}
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-sky-100 text-sky-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                              <Clock3 className="w-4 h-4" />
                            </div>
                            
                            {/* Content */}
                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                              <div className="flex items-center justify-between mb-2">
                                <Badge variant="secondary" className="bg-sky-50 text-sky-700 hover:bg-sky-50 font-bold">
                                  {activity.time}
                                </Badge>
                                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{activity.duration}</span>
                              </div>
                              <h4 className="text-lg font-bold text-slate-900 mb-2">{activity.activity}</h4>
                              <p className="text-slate-600 text-sm leading-relaxed mb-4">{activity.description}</p>
                              
                              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                                <div className="flex items-center gap-1.5 text-slate-500">
                                  <MapPin className="w-4 h-4 text-slate-400" />
                                  <span className="font-medium">{activity.location}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-slate-500">
                                  <Star className="w-4 h-4 text-slate-400" />
                                  <span className="font-medium">{activity.cost}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl bg-slate-50 border border-slate-100 p-6">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                          <UtensilsCrossed className="w-4 h-4" /> Meals for the day
                        </h4>
                        <div className="grid gap-4 md:grid-cols-3">
                          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                            <p className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">Breakfast</p>
                            <p className="font-medium text-slate-700">{day.meals.breakfast}</p>
                          </div>
                          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                            <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">Lunch</p>
                            <p className="font-medium text-slate-700">{day.meals.lunch}</p>
                          </div>
                          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
                            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">Dinner</p>
                            <p className="font-medium text-slate-700">{day.meals.dinner}</p>
                          </div>
                        </div>
                      </div>

                      {day.tips && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-sm text-amber-800 flex items-start gap-3">
                          <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                          <p className="leading-relaxed"><strong className="font-bold">Daily Tip:</strong> {day.tips}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <hr className="border-slate-200" />

            {/* 3. FLIGHTS */}
            <section id="flights" className="scroll-mt-28">
              <SectionHeader 
                title="Flight Options" 
                icon={Plane} 
                description="Best routes selected based on your destination and origin." 
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {travelPlan.flights?.map((flight, idx) => (
                  <Card key={idx} className={`${cardClass} overflow-hidden flex flex-col`}>
                    <div className="relative h-48 shrink-0">
                      <img
                        src={flight.image_url}
                        alt={flight.airline}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <h3 className="text-2xl font-bold text-white drop-shadow-md">{flight.airline}</h3>
                        <Badge className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border-0">
                          {flight.class}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-6">
                      <div>
                        <p className="text-sm font-bold text-sky-600 uppercase tracking-wider mb-4">{flight.route}</p>
                        <div className="space-y-4 relative before:absolute before:inset-y-2 before:left-[11px] before:w-0.5 before:bg-slate-200">
                          <div className="relative flex items-center gap-4 pl-8">
                            <div className="absolute left-0 w-6 h-6 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center z-10" />
                            <div>
                              <p className="text-xs text-slate-500 font-medium">Departure</p>
                              <p className="font-bold text-slate-900">{flight.departure}</p>
                            </div>
                          </div>
                          <div className="relative flex items-center gap-4 pl-8">
                            <div className="absolute left-0 w-6 h-6 rounded-full bg-slate-900 border-2 border-slate-900 flex items-center justify-center z-10">
                              <MapPin className="w-3 h-3 text-white" />
                            </div>
                            <div>
                              <p className="text-xs text-slate-500 font-medium">Arrival</p>
                              <p className="font-bold text-slate-900">{flight.arrival}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4 pt-4 border-t border-slate-100">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500 font-medium flex items-center gap-2"><Clock3 className="w-4 h-4"/> {flight.duration}</span>
                          <span className="text-2xl font-black text-slate-900">{flight.price}</span>
                        </div>
                        <div className="rounded-xl bg-slate-50 p-3 text-xs font-medium text-slate-600 border border-slate-100 flex gap-2 items-start">
                          <span className="text-xl leading-none">💡</span> 
                          <p className="leading-tight">{flight.booking_tip}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <hr className="border-slate-200" />

            {/* 4. PLACES */}
            <section id="places" className="scroll-mt-28">
              <SectionHeader 
                title="Must-Visit Places" 
                icon={MapPin} 
                description="Top rated attractions and hidden gems." 
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {travelPlan.places.map((place, idx) => (
                  <Card key={idx} className={`${cardClass} overflow-hidden group flex flex-col`}>
                    <div className="relative h-56 overflow-hidden shrink-0">
                      <img
                        src={place.image_url}
                        alt={place.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1488646953014-c8cb21422703?auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
                      <div className="absolute top-4 right-4">
                        <div className="flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-white backdrop-blur-md">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold">{place.rating}/5.0</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge className="mb-2 bg-sky-500/80 hover:bg-sky-500 text-white border-0 backdrop-blur-sm">
                          {place.category}
                        </Badge>
                        <h3 className="text-xl font-bold text-white line-clamp-1">{place.name}</h3>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <p className="text-sm leading-relaxed text-slate-600 line-clamp-3">{place.description}</p>
                      
                      <div className="space-y-3 pt-2">
                        <div className="flex items-center gap-3 text-sm font-medium text-slate-700">
                          <MapPin className="h-4 w-4 text-slate-400" />
                          <span className="truncate">{place.location}</span>
                        </div>
                        <div className="flex justify-between text-sm py-2 border-y border-slate-100">
                          <span className="text-slate-500">Best Time: <strong className="text-slate-900 font-semibold">{place.best_time}</strong></span>
                          <span className="text-slate-500">Fee: <strong className="text-slate-900 font-semibold">{place.entry_fee}</strong></span>
                        </div>
                        {place.tips && (
                          <p className="text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                            <strong className="text-slate-800">Tip:</strong> {place.tips}
                          </p>
                        )}
                      </div>

                      <a
                        href={place.maps_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block mt-auto pt-2"
                      >
                        <Button variant="outline" className="w-full rounded-xl border-slate-200 hover:bg-slate-50 gap-2 font-semibold">
                          View on Maps <ChevronRight className="w-4 h-4"/>
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <hr className="border-slate-200" />

            {/* 5. DINING */}
            <section id="dining" className="scroll-mt-28">
              <SectionHeader 
                title="Food & Dining" 
                icon={UtensilsCrossed} 
                description="Culinary experiences you can't miss." 
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {travelPlan.restaurants.map((restaurant, idx) => (
                  <Card key={idx} className={`${cardClass} overflow-hidden flex flex-col`}>
                    <div className="relative h-48 shrink-0">
                      <img
                        src={restaurant.image_url}
                        alt={restaurant.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex justify-between">
                        <Badge className="bg-white/90 text-slate-900 hover:bg-white border-0 font-bold shadow-sm">
                          {restaurant.budget_level}
                        </Badge>
                        <div className="flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-white backdrop-blur-md">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-bold">{restaurant.rating}/5.0</span>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white leading-tight">{restaurant.name}</h3>
                        <p className="text-slate-300 text-sm font-medium">{restaurant.cuisine}</p>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-1 flex flex-col space-y-4">
                      <p className="text-sm text-slate-600 line-clamp-2">{restaurant.description}</p>
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {restaurant.specialties.slice(0,3).map((item, i) => (
                          <Badge key={i} variant="secondary" className="bg-orange-50 text-orange-700 hover:bg-orange-50 border-orange-100 rounded-md font-semibold">
                            {item}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-auto space-y-3 pt-4 border-t border-slate-100">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-medium">Avg Cost</span>
                          <span className="font-bold text-slate-900">{restaurant.avg_cost_per_person}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-slate-500 font-medium">Vibe</span>
                          <span className="font-medium text-slate-800">{restaurant.atmosphere}</span>
                        </div>
                        {restaurant.reservation_needed && (
                          <div className="w-full text-center py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider">
                            Reservation Required
                          </div>
                        )}
                        <a
                          href={restaurant.maps_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block pt-2"
                        >
                           <Button variant="outline" className="w-full rounded-xl border-slate-200 hover:bg-slate-50 gap-2 font-semibold">
                             Directions <MapPin className="w-4 h-4"/>
                           </Button>
                        </a>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <hr className="border-slate-200" />

            {/* 6. HOTELS */}
            <section id="hotels" className="scroll-mt-28">
              <SectionHeader 
                title="Recommended Stays" 
                icon={HotelIcon} 
                description="Where to rest and recharge." 
              />
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {travelPlan.hotels.map((hotel, idx) => (
                  <Card key={idx} className={`${cardClass} overflow-hidden group`}>
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={hotel.image_url}
                        alt={hotel.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-indigo-500 hover:bg-indigo-600 text-white border-0 shadow-md">
                          {hotel.category}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-1 mb-1 text-amber-400">
                          {Array.from({ length: Math.floor(hotel.rating) }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <h3 className="text-xl font-bold text-white">{hotel.name}</h3>
                        <p className="text-slate-300 text-sm flex items-center gap-1 mt-1 truncate">
                          <MapPin className="w-3.5 h-3.5"/> {hotel.location}
                        </p>
                      </div>
                    </div>
                    <CardContent className="p-6 space-y-5">
                      <div className="flex justify-between items-end border-b border-slate-100 pb-4">
                        <div>
                          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Room Type</p>
                          <p className="font-bold text-slate-900">{hotel.room_type}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-slate-900">{hotel.price_per_night}</p>
                          <p className="text-xs text-slate-500 font-medium">per night</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities.slice(0, 4).map((amenity, i) => (
                          <span key={i} className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                            {amenity}
                          </span>
                        ))}
                      </div>

                      {hotel.booking_tip && (
                         <div className="rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs text-slate-600">
                           <strong className="text-sky-800">Tip:</strong> {hotel.booking_tip}
                         </div>
                      )}

                      <a href={hotel.maps_link} target="_blank" rel="noopener noreferrer" className="block pt-2">
                         <Button className="w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800 font-semibold h-12">
                           View Details & Location
                         </Button>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <hr className="border-slate-200" />

            {/* 7. SERVICES & SAFETY (Combined into one grid) */}
            <section id="safety" className="scroll-mt-28">
              <SectionHeader 
                title="Essential Services & Safety" 
                icon={ShieldAlert} 
                description="Important contacts and locations for a worry-free trip." 
              />
              
              <div className="grid gap-8 lg:grid-cols-3">
                {/* Emergency Info */}
                <div className="lg:col-span-1">
                  <Card className="h-full rounded-[28px] border-red-200 bg-red-50/50 shadow-lg shadow-red-100/50">
                    <CardHeader className="pb-4">
                      <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-4 border border-red-200">
                        <PhoneCall className="w-6 h-6" />
                      </div>
                      <CardTitle className="text-2xl font-black text-red-950">Emergency Dial</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {travelPlan.emergency ? (
                        <>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-red-100">
                              <span className="font-bold text-slate-600">Police</span>
                              <span className="text-xl font-black text-slate-900">{travelPlan.emergency.police || "N/A"}</span>
                            </div>
                            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-red-100">
                              <span className="font-bold text-slate-600">Ambulance</span>
                              <span className="text-xl font-black text-red-600">{travelPlan.emergency.ambulance || "N/A"}</span>
                            </div>
                            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-red-100">
                              <span className="font-bold text-slate-600">Fire</span>
                              <span className="text-xl font-black text-orange-600">{travelPlan.emergency.fire || "N/A"}</span>
                            </div>
                            <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-red-100">
                              <span className="font-bold text-slate-600">Tourist Help</span>
                              <span className="text-xl font-black text-blue-600">{travelPlan.emergency.tourist_helpline || "N/A"}</span>
                            </div>
                          </div>
                          {travelPlan.emergency.general_advice && (
                             <p className="text-sm font-medium text-red-800 bg-red-100/50 p-4 rounded-xl leading-relaxed">
                               {travelPlan.emergency.general_advice}
                             </p>
                          )}
                        </>
                      ) : (
                        <p className="text-slate-500">No emergency information available.</p>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Local Services */}
                <div className="lg:col-span-2 space-y-4">
                  {travelPlan.services && travelPlan.services.length > 0 ? (
                    travelPlan.services.map((service, idx) => (
                      <Card key={idx} className={`${cardClass} flex flex-col sm:flex-row items-center gap-6 p-6`}>
                        <div className="w-16 h-16 shrink-0 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100">
                           <Stethoscope className="w-8 h-8" />
                        </div>
                        <div className="flex-1 space-y-2 text-center sm:text-left">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
                            <h4 className="text-xl font-bold text-slate-900">{service.name}</h4>
                            <Badge variant="outline" className="w-fit mx-auto sm:mx-0 rounded-full border-slate-200 text-slate-600">
                              {service.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600">{service.description}</p>
                          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-sm font-medium text-slate-500 pt-1">
                             <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4"/> {service.location}</span>
                             <span className="flex items-center gap-1.5"><Clock3 className="w-4 h-4"/> {service.operating_hours}</span>
                             <span className="flex items-center gap-1.5"><PhoneCall className="w-4 h-4"/> {service.contact_info}</span>
                          </div>
                        </div>
                        <a href={service.maps_link} target="_blank" rel="noopener noreferrer" className="shrink-0 w-full sm:w-auto">
                          <Button variant="secondary" className="w-full rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold">
                            Map
                          </Button>
                        </a>
                      </Card>
                    ))
                  ) : (
                    <div className="h-full rounded-[28px] border border-dashed border-slate-300 bg-white/50 flex items-center justify-center p-10 text-slate-500">
                      No additional local services listed.
                    </div>
                  )}
                </div>
              </div>
            </section>

            <div className="flex flex-col items-center justify-center gap-4 pt-12 pb-24 sm:flex-row">
              <Button
                onClick={() => {
                  setTravelPlan(null);
                  setUserInput("");
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                variant="outline"
                className="h-14 rounded-2xl border-slate-300 bg-white/80 px-8 text-base font-bold text-slate-700"
              >
                Plan Another Trip
              </Button>
              <Button
                onClick={() => window.print()}
                className="h-14 rounded-2xl bg-slate-900 px-8 text-base font-bold text-white shadow-xl shadow-slate-900/20 hover:bg-slate-800"
              >
                Save as PDF / Print
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
