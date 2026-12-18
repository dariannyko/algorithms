function nearestDrone(drones: number[][], target: number[]): number {
  function calcDistance(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ): number {
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  }

  let least = Infinity;
  let result = -1;
  for (let i = 0; i < drones.length; i++) {
    const drone = drones[i];
    const distance = calcDistance(drone[0], drone[1], target[0], target[1]);
    if (distance <= drone[2] && distance < least) {
      result = i;
      least = distance;
    }
  }
  return result;
}
