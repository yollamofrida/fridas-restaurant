"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import Image from "next/image"


export default function MenuPage() {
  return (
      <div className="container mx-auto py-16 px-4 text-white">
        <Tabs defaultValue="Breakfast" className="w-full">
          <TabsList
              className="flex md:grid md:grid-cols-9 overflow-x-auto no-scrollbar gap-2 mb-8 bg-gray-800 pl-6 md:pl-0 rounded-lg"
          >
            <TabsTrigger value="Breakfast" className="data-[state=active]:bg-gray-700">Breakfast</TabsTrigger>
            <TabsTrigger value="Appetizers" className="data-[state=active]:bg-gray-700">Appetizers</TabsTrigger>
            <TabsTrigger value="Beverages" className="data-[state=active]:bg-gray-700">Beverages</TabsTrigger>
            <TabsTrigger value="Lunch" className="data-[state=active]:bg-gray-700">Lunch</TabsTrigger>
            <TabsTrigger value="Signature" className="data-[state=active]:bg-gray-700">Frida's Signature</TabsTrigger>
            <TabsTrigger value="Seafood" className="data-[state=active]:bg-gray-700">Seafood</TabsTrigger>
            <TabsTrigger value="CustomEnchiladas" className="data-[state=active]:bg-gray-700">Custom Enchiladas</TabsTrigger>
            <TabsTrigger value="Desserts" className="data-[state=active]:bg-gray-700">Desserts</TabsTrigger>
            <TabsTrigger value="Kids" className="data-[state=active]:bg-gray-700">Kids Menu</TabsTrigger>
          </TabsList>

          <TabsContent value="Breakfast" className="space-y-8">
            <ItemGrid items={breakfastItems} />
          </TabsContent>
          <TabsContent value="Appetizers" className="space-y-8">
            <ItemGrid items={appetizerItems} />
          </TabsContent>
          <TabsContent value="Beverages" className="space-y-8">
            <ItemGrid items={beverageItems} />
          </TabsContent>
          <TabsContent value="Lunch" className="space-y-8">
            <ItemGrid items={lunchItems} />
          </TabsContent>
          <TabsContent value="Signature" className="space-y-8">
            <ItemGrid items={signatureItems} />
          </TabsContent>
          <TabsContent value="Seafood" className="space-y-8">
            <ItemGrid items={seafoodItems} />
          </TabsContent>
          <TabsContent value="CustomEnchiladas" className="space-y-8">
            <ItemGrid items={customEnchiladasItems} />
          </TabsContent>
          <TabsContent value="Desserts" className="space-y-8">
            <ItemGrid items={dessertItems} />
          </TabsContent>
          <TabsContent value="Kids" className="space-y-8">
            <ItemGrid items={kidsItems} />
          </TabsContent>
        </Tabs>
      </div>
  )
}

function ItemGrid({ items }: { items: any[] }) {
  return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
            <MenuCard key={item.id} item={item} />
        ))}
      </div>
  )
}

function MenuCard({ item }: { item: any }) {
  const handleCall = () => {
    window.location.href = 'tel:9403413038';
  };

  return (
      <Card className="bg-gray-900 border-gray-800 overflow-hidden">
        <div className="relative h-48 w-full">
          <Image
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              fill
              className="object-cover"
          />
        </div>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>{item.name}</CardTitle>
            <span className="text-xl font-bold text-[#06B6D4]">
              ${item.price.toFixed(2)}
            </span>
          </div>
          <CardDescription className="text-gray-400">{item.description}</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button
              onClick={handleCall}
              className="w-full bg-[#06B6D4] hover:bg-[#0596B0]"
          >
            Call to Order Today!
          </Button>
        </CardFooter>
      </Card>
  )
}


const breakfastItems = [
  {
    id: 1,
    name: "Classic Frida's Breakfast",
    description: "Start your day with our Classic Frida's Breakfast , includes two eggs of your choice, with crispy bacon, breakfast potatoes, toast, and two buttermilk pancakes.",
    price: 10.0,
    image: "/menuPics/NewClassicFridasBreakfast.png",
  },
  {
    id: 7,
    name: "Frida's Breakfast Skillet",
    description: "Seasoned breakfast potatoes sautéed with bell peppers, onions, chorizo, bacon, ham, and queso fresco, with two eggs of your style.",
    price: 16.0,
    image: "/menuPics/NewFridasBreakfastSkillet.png",
  },
  {
    id: 14,
    name: "French Toast",
    description: "Delicately griddled French toast topped with blackberries, raspberries, a scoop of vanilla ice cream, fresh mint, and a dusting of powdered sugar.",
    price: 8.0,
    image: "/menuPics/NewFrenchToast.png",
  },
  {
    id: 2,
    name: "Birriaquiles",
    description: "Crispy tortilla chips smothered in red chile salsa, topped with tender birria, sour cream, onion, queso fresco, and two eggs of your choice.",
    price: 14.0,
    image: "/menuPics/NewBirriaquiles.png",
  },
  {
    id: 3,
    name: "Huevos a la Mexicana",
    description: "Three scrambled eggs with fresh pico de gallo, served with breakfast potatoes and refried beans.",
    price: 12.0,
    image: "/menuPics/NewHuevosALamexicana.png",
  },
  {
    id: 4,
    name: "Huevos Rancheros",
    description: "Sautéed pepper scrambled eggs served with smooth refried beans and crisp breakfast potatoes.",
    price: 12.0,
    image: "/menuPics/NewHuevosRancheros.png",
  },
  {
    id: 5,
    name: "Chorizo Omelette",
    description: "Three-egg omelet with Mexican chorizo and pico de gallo. Served with breakfast potatoes.",
    price: 14.0,
    image: "/menuPics/NewChorizoOmeltte.png",
  },
  {
    id: 6,
    name: "Veggie Omelette",
    description: "A three-egg omelet filled with sautéed seasonal vegetables: zucchini, bell peppers, and spinach, topped with sliced avocado and served with breakfast potatoes.",
    price: 13.0,
    image: "/menuPics/NewVegOmelette.png",
  },
  {
    id: 8,
    name: "Avocado Toast with Egg & Bacon",
    description: "Toasted brioche bread topped with smashed avocado, egg, and crispy bacon. Served with breakfast potatoes.",
    price: 14.0,
    image: "/placeholder.svg",
  },
  {
    id: 9,
    name: "Fresh Start Omelette",
    description: "Egg white omelette with spinach, mushrooms, tomato slices, and feta cheese. Served with toast and fruit.",
    price: 14.0,
    image: "/placeholder.svg",
  },
  {
    id: 10,
    name: "Cali Tacos",
    description: "2 Tacos (corn or flour) filled with scrambled eggs, bacon, cheese, and avocado. served with breakfast potatoes.",
    price: 12.0,
    image: "/menuPics/NewCaliTacos.png",
  },
  {
    id: 11,
    name: "Machaca Tacos",
    description: "2 Tacos (corn or flour) filled with scrambled eggs, cheese, and shredded beef, served with breakfast potatoes.",
    price: 14.0,
    image: "/menuPics/NewMachacaTacos.png",
  },
  {
    id: 13,
    name: "Mini Pancakes",
    description: "A stack of 10 fluffy mini pancakes dusted with powdered sugar, served with diced strawberries on the side and your choice of sauce: strawberry jam, chocolate syrup, Nutella, lechera, or classic syrup.",
    price: 10.0,
    image: "/menuPics/NewMiniPancakes.png",
  },
  {
    id: 15,
    name: "Waffle Fingers Special",
    description: "Five crispy waffle sticks served with fresh fruit and whipped cream.",
    price: 8.0,
    image: "/placeholder.svg",
  },
];


const appetizerItems = [
  {
    id: 103,
    name: "Bacon Jalapeno Cheese Dip",
    description: "A rich, melty dip made with jalapeños and a bacon cheese blend. Served with tortilla chips.",
    price: 10.0,
    image: "/menuPics/NewBaconCheeseDip.png",
  },
  {
    id: 104,
    name: "Supreme Nachos",
    description: "Tortilla chips with your choice of protein. Topped with melted cheese, guacamole, crema, diced tomato, jalapeños, black beans, and red onions.",
    price: 14.0,
    image: "/menuPics/NewSupremeNachos.png",
  },
  {
    id: 108,
    name: "Guacamole & Pork Belly Chicharron",
    description: "Guacamole served with four large crispy pork belly strips.",
    price: 18.0,
    image: "/menuPics/NewChicarron.png",
  },
  {
    id: 101,
    name: "Bacon-Wrapped Jalapenos",
    description: "Fresh jalapeños stuffed and wrapped in crispy bacon. Served with 4 handmade corn or flour tortillas.",
    price: 10.0,
    image: "/menuPics/NewBaconJalapenos.png",
  },
  {
    id: 102,
    name: "Trio Dip",
    description: "A shareable trio of house-made guacamole, fresh salsa, and bacon serrano cheese dip. Served with crispy tortilla chips.",
    price: 14.0,
    image: "/menuPics/NewTrioDip.png",
  },
  {
    id: 105,
    name: "Jícama Tajín Shrimp Bites",
    description: "3 Mini jícama tostadas topped with cucumber, cherry tomato, red onion, and shrimp salad in a light mayo dressing. Finished with Tajín.",
    price: 14.0,
    image: "/menuPics/NewJicamaShrimpBites.png",
  },
  {
    id: 106,
    name: "Frida's Sampler",
    description: "Sampler with 2 bacon-wrapped jalapeños, 2 ground beef empanadas, 4 mini chicken & cheese flautas, 2 mini quesabirrias, 2 mini quesadillas, served with salsa, guacamole, and sour cream.",
    price: 24.0,
    image: "/placeholder.svg",
  },
  {
    id: 107,
    name: "Cali Steak Fries",
    description: "Beef steak fries topped with guacamole, cheese, and jalapeños.",
    price: 14.0,
    image: "/placeholder.svg",
  },
];

const beverageItems = [
  {
    id: 201,
    name: "Cafe de Olla",
    description: "Traditional Mexican coffee brewed with cinnamon and piloncillo. Served hot with free refills.",
    price: 4.0,
    image: "/menuPics/NewCafeDeOlla.png",
  },
  {
    id: 202,
    name: "Aguas Frescas (20oz)",
    description: "Traditional drinks available in Horchata, Cucumber Lime, Jamaica, Mango, Pineapple, or Lemonade.",
    price: 4.5,
    image: "/menuPics/NewAguaFresca.png",
  },
  {
    id: 203,
    name: "Aguas Frescas (48oz)",
    description: "Large 48oz traditional drinks in Horchata, Cucumber Lime, Jamaica, Mango, Pineapple, or Lemonade.",
    price: 10.0,
    image: "/menuPics/aguafresecas.png?height=400&width=600",
  },
  {
    id: 204,
    name: "Glass Bottles",
    description: "Half-liter bottles of Mexican Coke, Sprite, or Orange Fanta.",
    price: 4.0,
    image: "/placeholder.svg",
  },
  {
    id: 205,
    name: "Small Glass Bottles",
    description: "Strawberry Fanta, Pineapple Fanta, Grape Fanta, or Topo Chico.",
    price: 3.0,
    image: "/placeholder.svg",
  },
  {
    id: 206,
    name: "Canned Sodas",
    description: "Coke, Diet Coke, Sprite, Orange Fanta, Manzanita Apple, Root Beer, Dr Pepper, Diet Dr Pepper, Pibb Xtra, or Fresca.",
    price: 2.0,
    image: "/placeholder.svg",
  },
  {
    id: 207,
    name: "Fountain Drinks (20oz)",
    description: "Coca-Cola, Sprite, Dr Pepper, Diet Coke, Lemonade, or Gold Peach Sweet Tea. Free refills included.",
    price: 4.5,
    image: "/placeholder.svg",
  },
]

const lunchItems = [
  {
    id: 607,
    name: "Sweet Chipotle Shrimp Bowl",
    description: "Shrimp glazed in agave chipotle sauce, served over white rice.",
    price: 12.0,
    image: "/menuPics/NewShrimpBowl.png",
  },
  {
    id: 601,
    name: "Ajillo Tilapia (Lunch Portion)",
    description: "5oz seared tilapia with garlic-guajillo sauce and mango pico. Served with rice and broccoli.",
    price: 12.0,
    image: "/menuPics/NewAjilloTilapia.png",
  },
  {
    id: 602,
    name: "Classic Quesadilla",
    description: "Quesadilla with your choice of protein. Includes guacamole, sour cream, salsa, and pico.",
    price: 12.0,
    image: "/menuPics/NewClassicQuesadilla.png",
  },
  {
    id: 603,
    name: "Taco Plate",
    description: "Two tacos with your choice of protein, topped with cilantro and onions. Served with rice, beans, sour cream, and guac.",
    price: 12.0,
    image: "/menuPics/NewTacoPlate.png",
  },
  {
    id: 604,
    name: "Creamy Poblano Pasta",
    description: "Spaghetti tossed in creamy poblano sauce, topped with grilled chicken breast.",
    price: 12.0,
    image: "/menuPics/NewPoblanoPasta.png",
  },
  {
    id: 605,
    name: "Frida's Taco Salad",
    description: "Taco salad with lettuce, beans, cheese, pico, sour cream, and protein in tortilla bowl.",
    price: 12.0,
    image: "/placeholder.svg",
  },
  {
    id: 606,
    name: "Tequila Lime Chicken Bowl",
    description: "Grilled chicken fajita strips with peppers, rice, beans, corn, zucchini, and squash.",
    price: 12.0,
    image: "/menuPics/NewTequilaChickenBowl.png",
  },
  {
    id: 610,
    name: "Lunch Fajitas",
    description: "Grilled chicken or beef cooked with peppers and onions. Served all together in one skillet with rice, beans, cheese, guacamole, sour cream, and pico de gallo.",
    price: 12.0,
    image: "/menuPics/NewLunchFajitas.png",
  },
];

const signatureItems = [
  {
    id: 403,
    name: "Grilled Ribeye Plate",
    description: "Juicy grilled ribeye steak paired with parsley potatoes and papas a la diabla. Served with roasted corn ribs and toppings.",
    price: 24.0,
    image: "/menuPics/NewGrilledRibeyePlate.png",
  },
  {
    id: 401,
    name: "Empanadas",
    description: "Three crispy turnovers filled with your choice of savory ground beef or smoky chipotle-braised chicken tinga. Fried to a golden finish.",
    price: 12.0,
    image: "/menuPics/NewEmpanadas.png",
  },
  {
    id: 414,
    name: "Handcrafted Almond Mole",
    description: "Almond mole topped with sesame seeds. Served with rice, tortillas, jalapeños, and chicken (white or dark meat).",
    price: 15.0,
    image: "/menuPics/NewAlmondMOle.png",
  },
  {
    id: 402,
    name: "Quesabirrias",
    description: "Tender, slow-cooked beef served with three warm tortillas and a rich beef broth for dipping.",
    price: 16.0,
    image: "/menuPics/NewQuesabirrias.png",
  },
  {
    id: 404,
    name: "Arrachera Chile Relleno Burrito",
    description: "Burrito filled with grilled arrachera steak, chile relleno, and creamy frijoles. Served with Mexican rice.",
    price: 18.0,
    image: "/menuPics/NewArracheraBurrito.png",
  },
  {
    id: 405,
    name: "Birria Ramen",
    description: "Birria beef over ramen noodles in birria broth, topped with cilantro, onions, and lime.",
    price: 15.0,
    image: "/menuPics/NewBirriaRamen.png",
  },
  {
    id: 406,
    name: "Flautas Traditionales",
    description: "Three flautas with your choice of tinga or birria. Served with beans, rice, lettuce, queso fresco, sour cream, and tomatoes.",
    price: 16.0,
    image: "/menuPics/NewFlautasTraditional.png",
  },
  {
    id: 407,
    name: "Street Taco Plate",
    description: "Three tacos with your choice of protein, rice, beans, sour cream, and guacamole.",
    price: 14.0,
    image: "/menuPics/NewStreetTacoPlate.png",
  },
  {
    id: 408,
    name: "Carne en su Jugo",
    description: "Beef simmered in its juices with tomatillo broth, bacon, and pinto beans. Garnished with onions, cilantro, and lime.",
    price: 16.0,
    image: "/placeholder.svg",
  },
  {
    id: 409,
    name: "Monster Burger",
    description: "Patty with bacon, sausage, ham, grilled pineapple, cheddar, and jalapeños on cheesy buns. Served with fries.",
    price: 16.0,
    image: "/menuPics/NewMonsterBurger.png",
  },
  {
    id: 410,
    name: "TJ Hot Dogs",
    description: "Two bacon-wrapped hot dogs with sautéed onions, pico, jalapeños, and fries. Includes condiments and a grilled chile.",
    price: 16.0,
    image: "/menuPics/NewTJHotDogs.png",
  },
  {
    id: 416,
    name: "Fajitas",
    description: "Sizzling grilled chicken or beef with peppers and onions, served alongside rice, beans, melted cheese, guacamole, sour cream, pico de gallo, and a fresh lime wedge on separate plates.",
    price: 20.0,
    image: "/menuPics/NewFajitas.png",
  },
  {
    id: 413,
    name: "Huarache con Arrachera",
    description: "Corn masa base with beans, lettuce, pico, crema, queso fresco. Served with grilled arrachera and toppings.",
    price: 17.0,
    image: "/menuPics/NewHuaracheArrachera.png",
  },
  {
    id: 415,
    name: "Tinga Tostadas",
    description: "Two tostadas layered with beans, chipotle chicken, lettuce, queso fresco, and crema.",
    price: 12.0,
    image: "/placeholder.svg",
  },
];

const seafoodItems = [
  {
    id: 506,
    name: "Camarones a la Diabla",
    description: "Spicy shrimp in fiery sauce, with salad, rice, and garlic butter toast.",
    price: 18.0,
    image: "/menuPics/NewCamaronesDiabla.png",
  },
  {
    id: 502,
    name: "Aguachile Verde",
    description: "Green aguachile with shrimp, cucumber, red onion, and avocado in spicy lime-serrano salsa.",
    price: 18.0,
    image: "/menuPics/NewAquachileVerde.png",
  },
  {
    id: 507,
    name: "Chipotle Shrimp Tacos",
    description: "Two tacos with grilled shrimp, slaw, jalapeños, cilantro, and chipotle sauce. Served with rice.",
    price: 16.0,
    image: "/menuPics/NewChipotleTacos.png",
  },
  {
    id: 505,
    name: "Shrimp Salad Tostadas",
    description: "Three tostadas with shrimp, lettuce, avocado, and dressing.",
    price: 12.0,
    image: "/menuPics/NewShrimpSaladTostadas.png",
  },
  {
    id: 501,
    name: "Mango Ceviche",
    description: "Shrimp with mango, onion, celery, cucumber in citrus-chile marinade. Served on four Tajin tostadas.",
    price: 18.0,
    image: "/menuPics/NewMangoCeviche.png",
  },
  {
    id: 503,
    name: "Ensenada Cod Tacos",
    description: "Beer-battered fish tacos with cabbage slaw and chipotle crema.",
    price: 14.0,
    image: "/menuPics/NewCodTacos.png",
  },
  {
    id: 504,
    name: "Tacos Gobernador",
    description: "Two grilled shrimp tacos with peppers, melted cheese, and chili oil.",
    price: 14.0,
    image: "/placeholder.svg",
  },
  {
    id: 508,
    name: "Ajillo Tilapia",
    description: "Seared tilapia in garlic-guajillo sauce with mango pico. Served with rice and steamed broccoli.",
    price: 16.0,
    image: "/menuPics/NewAjilloTilapia.png",
  },
];

const customEnchiladasItems = [
  {
    id: 801,
    name: "Green Guajillo",
    description: "Enchiladas smothered in our signature green guajillo sauce, topped with melted cheese and fresh cilantro.",
    price: 14.0,
    image: "/menuPics/NewGreenGuajillo.png",
  },
  {
    id: 802,
    name: "Creamy Chilly Cheese",
    description: "Enchiladas covered in our creamy chilly cheese sauce, garnished with diced tomatoes and green onions.",
    price: 14.0,
    image: "/menuPics/NewChillyCheese.png",
  },
  {
    id: 803,
    name: "Roasted Poblano",
    description: "Enchiladas topped with our roasted poblano sauce, finished with queso fresco and a drizzle of crema.",
    price: 14.0,
    image: "/menuPics/NewRoastedPoblano.png",
  },
];

const dessertItems = [
  {
    id: 704,
    name: "Sopapias",
    description: "Six golden, puffy fried dough pieces sprinkled with cinnamon sugar, served with your choice of honey, cajeta, or Nutella for dipping.",
    price: 7.0,
    image: "/menuPics/NewSopapias.png",
  },
  {
    id: 701,
    name: "Churro Cheesecake",
    description: "Cheesecake with cinnamon-sugar crust, strawberries, Nutella, and whipped cream.",
    price: 9.0,
    image: "/menuPics/NewChurroCheesecake.png",
  },
  {
    id: 702,
    name: "Mango Flan",
    description: "Caramel flan topped with diced mango.",
    price: 6.0,
    image: "/placeholder.svg",
  },
  {
    id: 703,
    name: "Pastel de Tres Leches",
    description: "Three-milk sponge cake topped with chocolate, lechera, whipped cream, strawberries, and mint.",
    price: 9.0,
    image: "/menuPics/NewPastelDeTresLeches.png",
  },
];

const kidsItems = [
  {
    id: 301,
    name: "Cheeseburger Sliders",
    description: "Two mini cheeseburgers with plain melted cheese on a soft bun, served with fries. Includes juice & fruit cup.",
    price: 10.0,
    image: "/placeholder.svg",
  },
  {
    id: 302,
    name: "Mini Quesabirrias",
    description: "Three mini quesabirrias filled with tender beef and melted cheese, served with consomé for dipping. Includes juice & fruit cup.",
    price: 10.0,
    image: "/placeholder.svg",
  },
  {
    id: 303,
    name: "Chicken Strips w/ Fries",
    description: "Two crispy breaded chicken tenders with golden fries. Includes juice & fruit cup.",
    price: 10.0,
    image: "/placeholder.svg",
  },
  {
    id: 304,
    name: "Kids Taco Plate",
    description: "Two tacos with your meat of choice, served with a side of Mexican rice. Includes juice & fruit cup.",
    price: 10.0,
    image: "/placeholder.svg",
  },
  {
    id: 305,
    name: "Kids Quesadilla",
    description: "A flour tortilla filled with melted cheese or grilled chicken and cheese, served with a side of rice or fries. Includes juice & fruit cup.",
    price: 10.0,
    image: "/placeholder.svg",
  },
]
