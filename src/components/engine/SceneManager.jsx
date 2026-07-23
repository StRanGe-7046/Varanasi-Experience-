import React, { Suspense } from "react";
import { useCity } from "../../context/CityContext.jsx";

export const SceneManager = () => {
  const { activeCity, currentRoute } = useCity();

  if (!activeCity || !activeCity.scenes) return null;

  // Resolve the scene component corresponding to the current route (e.g. home, history, etc.)
  const ActiveSceneComponent = activeCity.scenes[currentRoute] || activeCity.scenes.home;

  if (!ActiveSceneComponent) return null;

  return (
    <Suspense fallback={null}>
      {/* Dynamic mounting of active page's geometry */}
      <ActiveSceneComponent />
    </Suspense>
  );
};

export default SceneManager;
