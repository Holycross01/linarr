declare module "react-quill" {
  import * as React from "react";

  export interface ReactQuillProps {
    theme?: string;
    value?: string;
    onChange?: (value: string) => void;
    readOnly?: boolean;
    placeholder?: string;
    modules?: Record<string, any>;
    formats?: string[];
    className?: string;
    style?: React.CSSProperties;
  }

  export interface ReactQuillRef {
    getEditor: () => any;
    focus: () => void;
    blur: () => void;
  }

  const ReactQuill: React.ForwardRefExoticComponent<
    ReactQuillProps & React.RefAttributes<ReactQuillRef>
  >;

  export default ReactQuill;
}
