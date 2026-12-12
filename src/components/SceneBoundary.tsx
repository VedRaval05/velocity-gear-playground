import { Component, type ReactNode } from "react";

interface Props {
  fallback: ReactNode;
  children: ReactNode;
}

/** Shows a static fallback when a 3D scene throws (no WebGL, lost context, ...). */
export class SceneBoundary extends Component<Props, { failed: boolean }> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: unknown) {
    console.warn("3D scene unavailable, showing fallback", error);
  }

  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
