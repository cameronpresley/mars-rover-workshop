export type Func<T1, T2> = (a: T1) => T2;
export function compose<T1, T2, T3>(
  f: Func<T1, T2>,
  g: Func<T2, T3>,
): Func<T1, T3> {
  return (a) => g(f(a));
}
