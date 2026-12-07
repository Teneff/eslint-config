function useValue(): number {
  return 1
}

export function App({ show }: { show: boolean }) {
  if (show) {
    useValue()
  }
  return 'app'
}
