import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";

import SmashKarts from "@/pages/smash-karts";
import GoogleSnake from "@/pages/google-snake";
import SpriteAviator from "@/pages/spribe-aviator";
import SpribeMines from "@/pages/spribe-mines";
import SpribeDice from "@/pages/spribe-dice";
import SpribeMiniRoulette from "@/pages/spribe-mini-roulette";
import SpriteHilo from "@/pages/spribe-hilo";
import SpribePlinko from "@/pages/spribe-plinko";
import SpriteGoal from "@/pages/spribe-goal";
import SpriteKeno from "@/pages/spribe-keno";
import SpriteHotline from "@/pages/spribe-hotline";
import SpriteKeno80 from "@/pages/spribe-keno80";
import SpriteBalloon from "@/pages/spribe-balloon";
import SpriteTrader from "@/pages/spribe-trader";

import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />

      <Route path="/smash-karts" component={SmashKarts} />
      <Route path="/google-snake" component={GoogleSnake} />
      <Route path="/spribe-aviator" component={SpriteAviator} />
      <Route path="/spribe-mines" component={SpribeMines} />
      <Route path="/spribe-dice" component={SpribeDice} />
      <Route path="/spribe-mini-roulette" component={SpribeMiniRoulette} />
      <Route path="/spribe-hilo" component={SpriteHilo} />
      <Route path="/spribe-plinko" component={SpribePlinko} />
      <Route path="/spribe-goal" component={SpriteGoal} />
      <Route path="/spribe-keno" component={SpriteKeno} />
      <Route path="/spribe-hotline" component={SpriteHotline} />
      <Route path="/spribe-keno80" component={SpriteKeno80} />
      <Route path="/spribe-balloon" component={SpriteBalloon} />
      <Route path="/spribe-trader" component={SpriteTrader} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
