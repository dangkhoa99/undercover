/** The union of the string values of a class that extends `ConstClass`. */
export type TConstValue<ClassType> = Extract<ClassType[keyof ClassType], string>;
