import type { AriaAttributes, Key, KeyboardEvent, MouseEvent, ReactElement, ReactNode, RefObject } from 'react';
import type { DeprecatedUIColor, DocumentHistoryUIColor, UIColor } from './system/styles/color/color';
/**
 * An object containing CSS Properties which define styling.
 *
 * @remarks
 * This is similar to the CSS properties in the declaration block of a
 * {@link https://drafts.csswg.org/css2/#rule-sets-dfn | CSS Rule set}.
 *
 * @see {@link fonto-documentation/docs/configure/learn-more-about/fonto-design-system-fds/fds-concepts.xml#id-e6ac1a9d-5e05-fd88-fb77-5f6de6dc32ad | FDS styling}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS}
 *
 * @fontosdk importable
 */
export declare type ApplyCssDeclaration = {
    /**
     * @fontosdk
     */
    [propertyName: string]: any;
};
/**
 * Style(s) which can be applied to UI elements.
 *
 * @remarks
 * Can be created using
 * {@link fontoxml-design-system/src/system/styles/applyCss#default | applyCss}
 * which uses {@link ApplyCssRule | ApplyCssRule(s)} as input.
 * Or can be imported, for example from the predefined styles in FDS such as
 * {@link selected}.
 *
 * This can be used on a JSX element via object spread `{ ...styleAttributes }`,
 * or to combine with other styles using
 * {@link fontoxml-design-system/src/system/styles/applyCss#default | applyCss}.
 *
 * @see {@link fontoxml-design-system/src/system/styles/applyCss#default | applyCss}
 *
 * @fontosdk importable
 */
export declare type ApplyCssResult = {
    /**
     * @fontosdk
     */
    [attributeName: string]: '';
};
/**
 * @remarks
 * The input to use for {@link fontoxml-design-system/src/system/styles/applyCss#default | applyCss}.
 *
 * @see {@link fontoxml-design-system/src/system/styles/applyCss#default | applyCss}
 *
 * @fontosdk importable
 */
export declare type ApplyCssRule = ApplyCssDeclaration | ApplyCssResult | false | null | undefined;
/**
 * @remarks
 * Parameters passed to a {@link FdsRenderDropAnchorCallback}.
 *
 * @fontosdk importable
 */
export declare type FdsRenderDropAnchorCallbackParameters = {
    /**
     * {@inheritDoc FdsIsFocused}
     *
     * @fontosdk
     */
    isFocused: FdsIsFocused;
    /**
     * {@inheritDoc FdsIsDropOpened}
     *
     * @fontosdk
     */
    isDropOpened: FdsIsDropOpened;
    /**
     * {@inheritDoc FdsOnRefCallback}
     *
     * @fontosdk
     */
    onRef: FdsOnRefCallback;
    /**
     * {@inheritDoc FdsSetIsDropOpened}
     *
     * @fontosdk
     */
    setIsDropOpened: FdsSetIsDropOpened;
    /**
     * {@inheritDoc FdsToggleDrop}
     *
     * @fontosdk
     */
    toggleDrop: FdsToggleDrop;
};
/**
 * @remarks
 * A callback that is called at render time, used to render an anchor point to
 * trigger a drop from.
 *
 * @fontosdk importable
 */
export declare type FdsRenderDropAnchorCallback = (parameters: FdsRenderDropAnchorCallbackParameters) => JSX.Element;
/**
 * @fontosdk importable
 */
export declare type FdsRenderDropCallbackParameters = {
    /**
     * {@inheritDoc FdsSetIsDropOpened}
     *
     * @fontosdk
     */
    setIsDropOpened: FdsSetIsDropOpened;
};
/**
 * @remarks
 * A callback that is called at render time, used to render the {@link Drop}
 * corresponding to the anchor point.
 *
 * @fontosdk importable
 */
export declare type FdsRenderDropCallback = (parameters: FdsRenderDropCallbackParameters) => JSX.Element;
/**
 * @remarks
 * A callback that is called at every render of this component.
 * Expects a valid React component instance of the desired drop and its contents to be
 * returned.
 *
 * @fontosdk importable
 */
export declare type FdsRenderDrop = (parameters: {
    /**
     * @fontosdk
     */
    closeDrop: () => void;
}) => JSX.Element;
/**
 * @remarks
 * A preferred position for the positioner to 'try out'. If this position
 * spec can fit the positioned content, it is used. Otherwise the next item in
 * FdsPositionSpec is used. If none of the position specs can fit the content,
 * then a fallback/default position spec specific to the component is used.
 *
 * @fontosdk importable
 */
export declare type FdsPositionSpecItem = {
    /**
     * @remarks
     * The side of the element to position next to, uses naming based on
     * cardinal directions. Should be one of:
     *
     * - 'north'
     * - 'east'
     * - 'south'
     * - 'west'
     *
     * @fontosdk
     */
    direction: 'east' | 'north' | 'south' | 'west';
    /**
     * @remarks
     * How the position is aligned to the specified direction. Should be one of:
     *
     * - 'backward'
     * - 'center'
     * - 'forward'
     * @fontosdk
     */
    extension: 'backward' | 'center' | 'forward';
};
/**
 * @remarks
 * A preferred position for the positioner to 'try out' first. If this position
 * spec can fit the positioned content, it is used. Otherwise one of the fallback
 * positions for that component are used.
 *
 * @fontosdk importable
 */
export declare type FdsPositionSpec = FdsPositionSpecItem[];
/**
 * @remarks
 * The size of font to render. The possible values are:
 *
 * - 's'
 * - 'm'
 * - 'inherit'
 *
 * Defaults to 'm'.
 *
 * @fontosdk importable
 */
export declare type FdsLabelSizeName = 'inherit' | 'm' | 's';
/**
 * @remarks
 * The horizontal alignment of the (textual) content. The possible values are:
 *
 * - 'left'
 * - 'center'
 * - 'right'
 *
 * @fontosdk importable
 */
export declare type FdsAlign = 'center' | 'left' | 'right';
/**
 * @remarks
 * The value to use for CSS' align-items property, should be one of:
 *
 * - 'baseline',
 * - 'center',
 * - 'flex-end',
 * - 'flex-start',
 * - 'stretch'
 *
 * @fontosdk importable
 */
export declare type FdsAlignItems = 'baseline' | 'center' | 'flex-end' | 'flex-start' | 'stretch';
/**
 * @remarks
 * The value to use for CSS' align-self property, should be one of:
 *
 * - 'auto',
 * - 'baseline',
 * - 'center',
 * - 'flex-end',
 * - 'flex-start',
 * - 'stretch'
 *
 * @fontosdk importable
 */
export declare type FdsAlignSelf = 'baseline' | 'center' | 'flex-end' | 'flex-start' | 'stretch';
/**
 * @remarks
 * A single object or an array of objects containing style rules to apply to the
 * component.
 *
 * Eg.
 *
 * ```jsx
 * const styles = { maxHeight: '100px' };
 * ...
 * <Component applyCss={styles}>
 * ...
 * ```
 *
 * Note: Use this as a last resort to set certain styles that cannot be modified by
 * other, more explicit props (eg. use `<Flex flex="1" />` instead of
 * `<Flex applyCss={{ flex: '1' }} />`). This helps the framework to reuse more and
 * generate less runtime overhead which in turn helps with (re-)render performance
 * across the board.
 *
 * Best practices when using applyCss:
 *
 * 1. Separating or grouping style rules. Try to group related style rules that
 *    often change together in a single object. Separate unrelated style rules into
 *    separate objects. Try to reuse grouped styles when sensible.
 *
 * 2. Static and dynamic styles. Try to define as much of your style rules at the
 *    module level. This means they are only processed once by the CSS-in-JS
 *    framework. Which gives the best performance.
 *
 * Styles at the module level are called 'static' styles because they don't
 * (cannot) change during the program's runtime.
 *
 * You probably also have use cases for styling that depends on component props
 * (and/or other dynamic data in general). These are called 'dynamic' styles
 * because they might change during the program's runtime.
 *
 * Try to define dynamic styles statically (define your options at the module
 * level): eg. if you have a component that displays either red or green text based
 * on a prop (say, hasError), define two separate style objects at the module level
 * and write a module level function which chooses between the style objects based
 * on its parameters.
 *
 * If you can't, do not use applyCss: eg. if you have a component that has a height
 * prop to set its height, you cannot define your options at the module level:
 * height has an infinite number of values. Instead just set the style attribute of
 * the element directly using a JSX expression: Eg.
 * `<div style={{height: this.props.height }} />` instead of
 * `<div {...applyCss({ height: this.props.height })} />`.
 *
 * @fontosdk importable
 */
export declare type FdsApplyCssProp = ApplyCssRule | ApplyCssRule[];
/**
 * @remarks
 * The name of the color to use in the component. FDS has implemented a color
 * palette for all of the components implemented in the library.
 *
 * When building a custom component, try to use the existing colors as much as
 * possible. Try to find an FDS component which is similar to the component you're
 * building. When using colors this way, you can guarantee your component will use
 * the correct color when the style of the library updates.
 *
 * The possible values can be found in the example.
 *
 * @see {@link fds-playground/color-names}
 *
 * @fontosdk importable
 */
export declare type FdsColorName = DeprecatedUIColor | DocumentHistoryUIColor | UIColor;
/**
 * @remarks
 * Specifies the meaning and/or severity of the given feedback/message/toast/etc.
 * The possible values are: (from least to most severe)
 *
 * - 'success'
 * - 'info'
 * - 'warning'
 * - 'error'
 *
 * @fontosdk importable
 */
export declare type FdsConnotation = 'error' | 'info' | 'success' | 'warning';
/**
 * @remarks
 * The cursor to use if the mouse is hovered over the component.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/CSS/cursor}
 *
 * @fontosdk importable
 */
export declare type FdsCursor = string;
/**
 * @remarks
 * The symbol used to separate decimals from whole numbers. Can be specified to to
 * support the regional standard.
 *
 * Note, the data type of the value prop (and also that of the matching value
 * parameter of the onChange prop) of the component on which this prop is used, is
 * ALWAYS a valid JS number. Even if you use a custom decimal separator, this
 * separator is only shown inside the component UI to the actual user. You the
 * developer will always work with actual JS numbers; using a dot (.) as the
 * decimal separator.
 *
 * @fontosdk importable
 */
export declare type FdsDecimalSeparator = string;
/**
 * @remarks
 * The value used for the HTML "dir" attribute.
 * If not specified, the attribute is not rendered at all.
 *
 * See: https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/dir
 *
 * @fontosdk
 */
export declare type FdsDir = 'auto' | 'ltr' | 'rtl';
/**
 * @remarks
 * The visual to use when the component has no values. Usually displayed in a
 * {@link StateMessage} or {@link CompactStateMessage} as appropriate.
 *
 * - Icon: a name of an icon. This should be one of the {@link
 *   fonto-documentation/docs/configure/learn-more-about/font-awesome.xml | Font
 *   Awesome} icons. Do not include the fa- prefix, just use the icon names as-is
 *   from the documentation.
 * - ReactElement: a React Element (instance of a React Component, usually created
 *   with JSX)
 *
 * @fontosdk importable
 */
export declare type FdsEmptyVisual = FdsIconName | ReactElement;
/**
 * @remarks
 * The value to use for CSS' flex property.
 *
 * @fontosdk importable
 */
export declare type FdsFlexValue = number | string;
/**
 * @remarks
 * The value to use for CSS' flex-direction property, should be one of:
 *
 * - 'column',
 * - 'column-reverse',
 * - 'row',
 * - 'row-reverse'
 *
 * @fontosdk importable
 */
export declare type FdsFlexDirection = 'column-reverse' | 'column' | 'row-reverse' | 'row';
/**
 * @remarks
 * The value to use for CSS' flex-wrap property, should be one of:
 *
 * - 'no-wrap',
 * - 'wrap',
 * - 'wrap-reverse'
 *
 * @fontosdk importable
 */
export declare type FdsFlexWrap = 'no-wrap' | 'wrap-reverse' | 'wrap';
/**
 * @remarks
 * The name of the font size to render the textual content of the component in.
 * This will set the "font-size" and "line-height" CSS properties based on a
 * predefined set of values. Each font size represents a certain use case in which
 * it should be implemented, which is described below.
 *
 * Can be one of:
 *
 * - s: a small (regular) font size, used for compact text (like in {@link
 *   Tooltip}).
 * - m: the regular content font size.
 * - heading-level-4: the font size for a heading with level 4 (smallest heading).
 * - heading-level-3: the font size for a heading with level 3.
 * - heading-level-2: the font size for a heading with level 2.
 * - heading-level-1: the font size for a heading with level 1 (largest heading).
 * - inherit: derive the font size from the parent element.
 *
 * @fontosdk importable
 */
export declare type FdsFontSizeName = 'heading-level-1' | 'heading-level-2' | 'heading-level-3' | 'heading-level-4' | 'inherit' | 'm' | 's';
/**
 * @remarks
 * The name of the font stack to render the textual content of the component in.
 * This will set the "font-family" CSS property based on a predefined set of
 * values. Each font stack represents a certain use case in which it should be
 * implemented, which is described below.
 *
 * Can be one of:
 *
 * - content: a serif font, should be used for articles and longer (regular)
 *   content.
 * - interface: a sans-serif font, should be used for labels in components and
 *   other interface elements.
 * - monospace: a fixed-width font, should be used for code (examples).
 *
 * @fontosdk importable
 */
export declare type FdsFontStackName = 'content' | 'interface' | 'monospace';
/**
 * @remarks
 * Specifies human readable validation coming from user input in a form component.
 * Generally returned from a "validate" prop callback.
 *
 * @fontosdk importable
 */
export declare type FdsFormFeedback = {
    /**
     * @remarks
     * The connotation type name.
     *
     * @fontosdk
     */
    connotation: FdsConnotation;
    /**
     * @remarks
     * The feedback message.
     *
     * @fontosdk
     */
    message: FdsMessage;
};
/**
 * @remarks
 * Form feedback keyed by name (corresponds with the "name" prop on form
 * components).
 *
 * @fontosdk importable
 */
export declare type FdsFormFeedbackByName = {
    /**
     * @fontosdk
     */
    [key: string]: FdsFormFeedback;
};
/**
 * @remarks
 * Form values keyed by name (corresponds with the "name" prop on form components).
 *
 * @fontosdk importable
 */
export declare type FdsFormValueByName = {
    /**
     * @fontosdk
     */
    [key: string]: FdsValue;
};
/**
 * @remarks
 * The size in which the {@link GridItem} components should render. The possible values are:
 *
 * - 'xs'
 * - 's'
 * - 'm'
 * - 'l'
 *
 * @fontosdk importable
 */
export declare type FdsGridItemSize = 'l' | 'm' | 's' | 'xs';
/**
 * @remarks
 * Whether or not keyboard behavior in the component is enabled.
 *
 * @fontosdk importable
 */
export declare type FdsHasKeyboardBehavior = boolean;
/**
 * @remarks
 * The URL or URL fragment that the hyperlink points to. This will be rendered to
 * the "href" attribute of the anchor element.
 *
 * @fontosdk importable
 */
export declare type FdsHref = string;
/**
 * @remarks
 * The name of the icon displayed in the component.
 *
 * This should be one of the {@link
 * fonto-documentation/docs/configure/learn-more-about/font-awesome.xml | Font
 * Awesome} icons. Do not include the fa- prefix, just use the icon names as-is
 * from the documentation.
 *
 * @fontosdk importable
 */
export declare type FdsIconName = string;
/**
 * @remarks
 * The name of the icon displayed after the component.
 *
 * This should be one of the {@link
 * fonto-documentation/docs/configure/learn-more-about/font-awesome.xml | Font
 * Awesome} icons. Do not include the fa- prefix, just use the icon names as-is
 * from the documentation.
 *
 * @fontosdk importable
 */
export declare type FdsIconAfterName = FdsIconName;
/**
 * @remarks
 * The id of the item to scroll into the currently visible view of the list. If the
 * specified item is already within the view, no scrolling will occur. Note that if
 * a custom "itemKeyToUseAsId" prop is set, this will be used as the key to find
 * the item based on this prop.
 *
 * @fontosdk importable
 */
export declare type FdsIdToScrollIntoView = number | string;
/**
 * @remarks
 * Whether or not the textual content of the component should be rendered in a bold
 * font weight.
 *
 * @fontosdk importable
 */
export declare type FdsIsBold = boolean;
/**
 * @remarks
 * Whether or not the button should be rendered with rounded borders.
 *
 * This is used to render a wider button (containing the label) with significantly rounded borders
 * or to render a circular (containing an icon only) button.
 *
 * It does not apply when a Button is used as a masthead tab button.
 *
 * @fontosdk importable
 */
export declare type FdsIsRounded = boolean;
/**
 * @remarks
 * Whether or not the component should be rendered in a disabled state.
 *
 * @fontosdk importable
 */
export declare type FdsIsDisabled = boolean;
/**
 * @remarks
 * Whether or not the {@link Drop} corresponding to the component is opened.
 *
 * @fontosdk importable
 */
export declare type FdsIsDropOpened = boolean;
/**
 * @remarks
 * Whether or not this is the first item in the specified set of items.
 *
 * @fontosdk importable
 */
export declare type FdsIsFirstItem = boolean;
/**
 * @remarks
 * Whether or not the component should be rendered in a focused state.
 *
 * @fontosdk importable
 */
export declare type FdsIsFocused = boolean;
/**
 * @remarks
 * Whether or not the component grows to the full available height.
 *
 * @fontosdk importable
 */
export declare type FdsIsFullHeight = boolean;
/**
 * @remarks
 * Whether or not the component grows to the full available width.
 *
 * @fontosdk importable
 */
export declare type FdsIsFullWidth = boolean;
/**
 * @remarks
 * Whether or not the component should be rendered in a highlighted state.
 *
 * @fontosdk importable
 */
export declare type FdsIsHighlighted = boolean;
/**
 * @remarks
 * Whether or not the component is currently hovered.
 *
 * @fontosdk importable
 */
export declare type FdsIsHovered = boolean;
/**
 * @remarks
 * Whether or not the textual content of the component should be rendered as
 * italics.
 *
 * @fontosdk importable
 */
export declare type FdsIsItalic = boolean;
/**
 * @remarks
 * Whether or not this is the last item in the specified set of items.
 *
 * @fontosdk importable
 */
export declare type FdsIsLastItem = boolean;
/**
 * @remarks
 * Whether or not the component should be rendered in a muted state. This results
 * in the component being visualized less prominent in comparison to the default
 * state.
 *
 * @fontosdk importable
 */
export declare type FdsIsMuted = boolean;
/**
 * @remarks
 * Whether or not the {@link Popover} corresponding to the component is opened.
 *
 * @fontosdk importable
 */
export declare type FdsIsPopoverOpened = boolean;
/**
 * @remarks
 * Whether or not this component should act as a scroll container. Meaning, if it
 * should render a (vertical) scrollbar if the contents of the component exceed
 * their bounds; available space.
 *
 * When making a component a scroll container, a renderer is also introduced. This
 * is used to render positioned elements like {@link Drop} to.
 *
 * @fontosdk importable
 */
export declare type FdsIsScrollContainer = boolean;
/**
 * @remarks
 * Whether or not the component should be rendered in a selected state.
 *
 * @fontosdk importable
 */
export declare type FdsIsSelected = boolean;
/**
 * @remarks
 * The property key from each item in the items array to use as the id. Since items
 * are arbitrary and it can sometimes be devious to map them around, this serves as
 * a way to choose which property key should be used as the unique id.
 *
 * @fontosdk importable
 */
export declare type FdsItemKeyToUseAsId = string;
/**
 * @remarks
 * An item with an identifier property, used to distinguish items from each other.
 *
 * In some cases, the key of the "id" property is configurable using a
 * "itemKeyToUseAsId" prop.
 *
 * @fontosdk importable
 */
export declare type FdsItemWithId = {
    /**
     * @remarks
     * The unique identifier of the item, used to distinguish items from each other,
     * eg. when determining the selected item. The value of this identifier should
     * always be unique within a set of items.
     *
     * @fontosdk
     */
    id: number | string;
};
/**
 * @remarks
 * An item with a property with a string value to display and a property to hold
 * the actual value.
 *
 * @fontosdk importable
 */
export declare type FdsItemWithLabelAndIconAndIsDisabled = {
    /**
     * @remarks
     * The human readable label for the item, displayed by the component as needed.
     *
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * @remarks
     * The name of the icon, displayed by the component as needed.
     *
     * @fontosdk
     */
    icon?: FdsIconName;
    /**
     * @remarks
     * Whether or not the component should be rendered in a disabled state.
     *
     * @fontosdk
     */
    isDisabled?: FdsIsDisabled;
};
/**
 * @remarks
 * An item with a label property with a string value to display and a property to
 * hold the actual value.
 *
 * @fontosdk importable
 */
export declare type FdsItemWithLabelAndValue = {
    /**
     * @remarks
     * The human readable label for the item, displayed by the component as needed.
     *
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * @remarks
     * The content of the tooltip to be shown for the item.
     *
     * @fontosdk
     */
    tooltipContent?: FdsTooltipContent;
    /**
     * @remarks
     * The actual value of the item. This value is used to compare items, eg. when determining the selected item(s).
     *
     * Depending on the component, the data type in JavaScript might be restricted
     * further: for example a {@link TimeSelect} might expect a Date, a {@link TextInput} expects a
     * string etc.
     *
     * @fontosdk
     */
    value?: FdsValue;
    /**
     * {@inheritDoc FdsIconName}
     *
     * @fontosdk
     */
    icon?: FdsIconName;
};
/**
 * @remarks
 * The value to use for CSS' justify-content property, should be one of:
 *
 * - 'center',
 * - 'flex-end',
 * - 'flex-start',
 * - 'space-around'
 * - 'space-between'
 *
 * @fontosdk importable
 */
export declare type FdsJustifyContent = 'center' | 'flex-end' | 'flex-start' | 'space-around' | 'space-between';
/**
 * @remarks
 * A identifier used by React to distinguish items rendered from an iterator
 * function. Should be set as the "key" property on a component instance. This
 * should preferably be a unique key (like an "id" coming from a backend/CMS). When
 * items are being reordered, React uses this key property to determine which items
 * should be rerendered.
 *
 * @fontosdk importable
 */
export declare type FdsKey = Key;
/**
 * @remarks
 * The human readable label indicating a key binding (shortcut) displayed in the
 * component.
 *
 * @fontosdk importable
 */
export declare type FdsKeyBindingLabel = string;
/**
 * @remarks
 * The human readable label displayed in the component.
 *
 * @fontosdk importable
 */
export declare type FdsLabelValue = string;
/**
 * @remarks
 * The position of the {@link Label} rendered in {@link FormRow} relative to the
 * form field. The possible values are:
 *
 * - 'above'
 * - 'before'
 *
 * @fontosdk importable
 */
export declare type FdsLabelPosition = 'above' | 'before';
/**
 * @remarks
 * The CSS letter-spacing value to apply, defaults to 'normal' by the browser if
 * left unset.
 *
 * @fontosdk importable
 */
export declare type FdsLetterSpacing = string;
/**
 * @remarks
 * The amount of margin rendered by the component.
 *
 * This should be one of the following values:
 *
 * - 'auto' (let the browser determine the value, useful for block layout based
 *   centering)
 * - 's' (small)
 * - 'sm' (between small and medium)
 * - 'm' (medium)
 * - 'ml' (between medium and large)
 * - 'l' (large)
 *
 * If you can use space(Vertical|Horizontal)Size on a parent component, that is
 * preferred over using margin on a child component directly. I.e. prefer using the
 * spaceVerticalSize / spaceHorizontalSize over margin (and its derivations).
 *
 * @fontosdk importable
 */
export declare type FdsMarginSize = '0' | 'auto' | 'l' | 'm' | 'ml' | 's' | 'sm' | 0;
/**
 * @remarks
 * The amount of margin-bottom rendered by the component.
 *
 * @fontosdk importable
 */
export declare type FdsMarginSizeBottom = FdsMarginSize;
/**
 * @remarks
 * The amount of margin-right and margin-left rendered by the component.
 *
 * @fontosdk importable
 */
export declare type FdsMarginSizeHorizontal = FdsMarginSize;
/**
 * @remarks
 * The amount of margin-left rendered by the component.
 *
 * @fontosdk importable
 */
export declare type FdsMarginSizeLeft = FdsMarginSize;
/**
 * @remarks
 * The amount of margin-right rendered by the component.
 *
 * @fontosdk importable
 */
export declare type FdsMarginSizeRight = FdsMarginSize;
/**
 * @remarks
 * The amount of margin-top rendered by the component.
 *
 * @fontosdk importable
 */
export declare type FdsMarginSizeTop = FdsMarginSize;
/**
 * @remarks
 * The amount of margin-top and margin-bottom rendered by the component.
 *
 * @fontosdk importable
 */
export declare type FdsMarginSizeVertical = FdsMarginSize;
/**
 * @remarks
 * The maximum height of the component, sets the CSS "max-height" property.
 *
 * @fontosdk importable
 */
export declare type FdsMaxHeight = number | string;
/**
 * @remarks
 * The maximum width of the component, sets the CSS "max-width" property.
 *
 * @fontosdk importable
 */
export declare type FdsMaxWidth = number | string;
/**
 * @remarks
 * The human readable message displayed in the component, displayed inside a {@link
 * Text} component if you use a string. If you want to display inlines (such as a
 * {@link TextLink} component) inside your message. You have to provide the {@link
 * Text} component yourself. In that case, take care to set the align and colorName
 * prop as appropriate. For the align prop, use "center" or omit it as appropriate.
 * For the colorName prop, use "text-muted-color".
 *
 * @see {@link fds-playground/compact-state-message}
 * @see {@link fds-playground/state-message}
 *
 * @fontosdk importable
 */
export declare type FdsMessage = ReactNode;
/**
 * @remarks
 * The minimum height of the component, sets the CSS "min-height" property.
 *
 * @fontosdk importable
 */
export declare type FdsMinHeight = number | string;
/**
 * @remarks
 * The minimum width of the component, sets the CSS "min-width" property.
 *
 * @fontosdk importable
 */
export declare type FdsMinWidth = number | string;
/**
 * @remarks
 * The name of this component to identify it (and its value) when used inside an
 * intelligent container component which aggregates its children (and/or their
 * values), like a {@link Form}.
 *
 * @fontosdk importable
 */
export declare type FdsName = string;
/**
 * @remarks
 * The maximum amount of decimals allowed by the number input. If the amount of
 * decimals in the entered value surpasses the amount specified by this prop, the
 * value will be rounded to the specified maximum amount of decimals.
 *
 * @fontosdk importable
 */
export declare type FdsNumberOfDecimals = number;
/**
 * @remarks
 * A callback that is called whenever a component's value changes.
 *
 * This callback is called just before the "validate" prop is called.
 *
 * Use this callback to update local state which in turn should update the value
 * prop of the component whose callback just fired.
 *
 * @fontosdk importable
 *
 * @param value - A single value or an array of values, depending on the component that is changing.
 */
export declare type FdsOnChangeCallback = (value: FdsValue | FdsValue[]) => void;
/**
 * @remarks
 * A callback that is called whenever the component is clicked and is not in a
 * disabled state.
 *
 * @fontosdk importable
 */
export declare type FdsOnClickCallback = (event: MouseEvent) => void;
/**
 * @remarks
 * A callback that is called whenever the component is double clicked and is not in
 * a disabled state.
 *
 * @fontosdk importable
 */
export declare type FdsOnDoubleClickCallback = (event: MouseEvent) => void;
/**
 * @remarks
 * A callback that is called whenever a rendered item is clicked and is not in a
 * disabled state.
 *
 * @fontosdk importable
 *
 * @param item - The clicked item.
 */
export declare type FdsOnItemClickCallback = (item: FdsItemWithId) => void;
/**
 * @remarks
 * A callback that is called whenever a rendered item is double clicked and is not
 * in a disabled state.
 *
 * @fontosdk importable
 *
 * @param item - The double clicked item.
 */
export declare type FdsOnItemDoubleClickCallback = (item: FdsItemWithId) => void;
/**
 * @remarks
 * A callback that is called whenever the pointer is moved over a rendered item.
 * This callback is only fired when the pointer enters the rendered item.
 *
 * @fontosdk importable
 *
 * @param item - The hovered item.
 */
export declare type FdsOnItemMouseEnterCallback = (item: FdsItemWithId) => void;
/**
 * @remarks
 * A callback that is called whenever the pointer is moved off a rendered item.
 * This callback is only fired when the pointer leaves the rendered item.
 *
 * @fontosdk importable
 *
 * @param item - The item that is hovered off.
 */
export declare type FdsOnItemMouseLeaveCallback = (item: FdsItemWithId) => void;
/**
 * @remarks
 * A callback that is called whenever a key on the keyboard is pressed. This
 * callback is only fired when the key is pressed down.
 *
 * @fontosdk importable
 */
export declare type FdsOnKeyDownCallback = (event: KeyboardEvent) => void;
/**
 * @remarks
 * A callback that is called whenever the pointer is moved over the component. This
 * callback is only fired when the pointer enters the component.
 *
 * @fontosdk importable
 */
export declare type FdsOnMouseEnterCallback = (event: MouseEvent) => void;
/**
 * @remarks
 * A callback that is called whenever the pointer is moved off the component. This
 * callback is only fired when the pointer leaves the component.
 *
 * @fontosdk importable
 */
export declare type FdsOnMouseLeaveCallback = (event: MouseEvent) => void;
/**
 * @remarks
 * A callback that is called whenever a component's ref changes.
 *
 * Use this callback to get a ref to (the domNode of) a component. There shouldn't
 * be many usecases for using this prop yourself, but you might have to implement
 * it with a given argument from a render callback somewhere.
 *
 * For more information about React and "refs", check the {@link
 * https://reactjs.org/docs/refs-and-the-dom.html | React documentation}
 *
 * @fontosdk importable
 *
 * @param domNode - The domNode on which the component placed its ref callback attribute.
 */
export declare type FdsOnRefCallback = (element: HTMLElement | null) => void;
/**
 * @remarks
 * A callback that is called whenever a component's width and/or height changes.
 *
 * @fontosdk importable
 */
export declare type FdsOnResizeCallback = () => void;
/**
 * @remarks
 * A callback that is called whenever the dir value of the component's domNode changes.
 * This can happen through native shortcuts and UI or through Fonto's UI.
 * Implement this if you want to control the dir value of a component that uses dir,
 * for example to submit it alongside your form field content.
 *
 * @fontosdk
 */
export declare type FdsOnDirChangeCallback = (dir: FdsDir) => void;
/**
 * @remarks
 * The value of border radius rendered by the component.
 *
 * This should be a single size value, one of the following values:
 *
 * 'xs': for tiny components like checkboxes and tags. 's': for buttons, drops and
 * inputs. 'm': for popovers and cards. 'l': for modals and other large components.
 * 'xl': for even larger components like chips.
 * 'circle': 50% border-radius for building circular components. any custom value,
 * used as is
 *
 * @fontosdk importable
 */
export declare type FdsBorderRadiusSize = string | 'circle' | 'l' | 'm' | 's' | 'xl' | 'xs';
/**
 * @remarks
 * Whether or not the border radius is set to '0' on either the left or right side
 * (or on neither, which is the default).
 *
 * @fontosdk importable
 */
export declare type FdsDisableBorderRadiusOnSide = 'left' | 'right';
/**
 * @fontosdk importable
 */
export declare type FdsPaddingSizeName = '0' | 'l' | 'm' | 's' | 0;
/**
 * @remarks
 * The amount of padding rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large) to set the paddingSize for the top, right, bottom and left side to
 *   a single shared value.
 *
 * Or you can pass an object whose properties determine a specific padding size for
 * either:
 *
 * - 'horizontal': %single size value% to set the 'left' and 'right' padding to the
 *   given size value (one of the values listed above)
 *
 * - 'vertical': %single size value% to set the 'top' and 'bottom' padding
 *
 * Or you can pass any combination of 'bottom', 'horizontal', 'left', 'right',
 * 'top', 'vertical', where the more specific keys override the generic (eg.
 * setting 'left': 's' and 'horizontal': 'm' would result in a padding size of 's'
 * for the left side and a size of 'm' for the right side.
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSize = FdsPaddingSizeName | {
    /**
     * @fontosdk
     */
    horizontal?: FdsPaddingSizeName;
    /**
     * @fontosdk
     */
    vertical?: FdsPaddingSizeName;
    /**
     * @fontosdk
     */
    left?: FdsPaddingSizeName;
    /**
     * @fontosdk
     */
    right?: FdsPaddingSizeName;
    /**
     * @fontosdk
     */
    top?: FdsPaddingSizeName;
    /**
     * @fontosdk
     */
    bottom?: FdsPaddingSizeName;
};
/**
 * @remarks
 * The amount of padding-bottom rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSizeBottom = FdsPaddingSize;
/**
 * @remarks
 * The amount of padding-right and padding-left rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large) to set the paddingSize for the right and left side to a single
 *   shared value.
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSizeHorizontal = FdsPaddingSize;
/**
 * @remarks
 * The amount of padding-left rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSizeLeft = FdsPaddingSize;
/**
 * @remarks
 * The amount of padding-right rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSizeRight = FdsPaddingSize;
/**
 * @remarks
 * The amount of padding-top rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSizeTop = FdsPaddingSize;
/**
 * @remarks
 * The amount of padding-top and padding-bottom rendered by the component.
 *
 * This should be a either, A single size value, one of the following values:
 *
 * - 0 (zero, no padding at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large) to set the paddingSize for the top and bottom side to a single
 *   shared value.
 *
 * @fontosdk importable
 */
export declare type FdsPaddingSizeVertical = FdsPaddingSize;
/**
 * @remarks
 * The placeholder text displayed in component when it is empty, i.e. has no
 * values.
 *
 * @fontosdk importable
 */
export declare type FdsPlaceholder = string;
/**
 * @remarks
 * A callback that is called when rendering the empty state for a component, i.e.
 * when it has no values.
 *
 * Use this callback to customize the message displayed near the empty visual.
 *
 * @fontosdk importable
 *
 * @param inputValue - The current value of an input component, if used/applicable.
 *
 * @returns
 */
export declare type FdsRenderEmptyMessageCallback = (this: void, { textInputValue, }: {
    /**
     * @fontosdk
     */
    textInputValue: string;
}) => ReactNode;
/**
 * @remarks
 * The direction in which to scroll the specified item into view. Correlates with
 * the "scrollIdIntoView" prop.
 *
 * - This should be one of the following values:
 *
 * * 'auto' (minimally scrolls the specified item in view if the item is partially
 *   visible within the view, otherwise scrolls it into the top of the view)
 * * 'bottom' (always scrolls the specified item into the bottom of the view)
 * * 'top' (always scrolls the specified item into the top of the view)
 *
 * @fontosdk importable
 */
export declare type FdsScrollIntoViewDirection = 'auto' | 'bottom' | 'top';
/**
 * @remarks
 * The item that is visually presented in a selected state. Expects an item in the
 * same shape as expected by the "items" property.
 *
 * @fontosdk importable
 */
export declare type FdsSelectedItem = FdsItemWithId;
/**
 * @remarks
 * A function that can be called to set the opened state of the {@link Drop} that
 * corresponds to the component.
 *
 * @fontosdk importable
 *
 * @param Works - similar to React's setState from a useState hook, you can optionally provide a
 *                callback which will be called with the current value.
 *
 * @returns
 */
export declare type FdsSetIsDropOpened = (isDropOpened: boolean | ((isDropOpened: boolean) => boolean)) => void;
/**
 * @remarks
 * A function that can be called to set the opened state of the {@link Popover}
 * that corresponds to the component.
 *
 * Works similar to React's setState from a useState hook, you can optionally
 * provide a callback which will be called with the current value.
 *
 * @fontosdk importable
 */
export declare type FdsSetIsPopoverOpened = (isPopoverOpened: boolean | ((isPopoverOpened: boolean) => boolean)) => void;
/**
 * @remarks
 * The amount of space (or margin) between the children of the component. Depending
 * on the flexDirection value, either horizontal or vertical space is created.
 *
 * This should be one of the following values:
 *
 * - '0' (zero, no margin at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsSpaceSize = '0' | 'l' | 'm' | 's';
/**
 * @remarks
 * The amount of horizontal space (or margin) between the children of the
 * component.
 *
 * This should be one of the following values:
 *
 * - 0 (zero, no margin at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsSpaceHorizontalSize = FdsSpaceSize;
/**
 * @remarks
 * The amount of vertical space (or margin) between the children of the component.
 *
 * This should be one of the following values:
 *
 * - 0 (zero, no margin at all)
 * - 's' (small)
 * - 'm' (medium)
 * - 'l' (large)
 *
 * @fontosdk importable
 */
export declare type FdsSpaceVerticalSize = FdsSpaceSize;
/**
 * @remarks
 * Specifies the meaning and/or severity of the given context. The possible values
 * are:
 *
 * - 'muted'
 * - 'info'
 * - 'success'
 * - 'warning'
 * - 'error'
 *
 * @fontosdk importable
 */
export declare type FdsStateMessageConnotation = FdsConnotation | 'muted';
/**
 * @remarks
 * Specifies the browsing context of the hyperlink. This should include the name of
 * the window/tab in which the link should open. This will be rendered to the
 * "target" attribute of the anchor element.
 *
 * The following values have special meanings (according to the HTML5 spec):
 *
 * - `_self`: Load the URL into the same browsing context as the current one. This
 *   is the default behavior.
 * - `_blank`: Load the URL into a new browsing context. This is usually a tab, but
 *   users can configure browsers to use new windows instead.
 * - `_parent`: Load the URL into the parent browsing context of the current one. If
 *   there is no parent, this behaves the same way as `_self`.
 * - `_top`: Load the URL into the top-level browsing context (that is, the
 *   "highest" browsing context that is an ancestor of the current one, and has no
 *   parent). If there is no parent, this behaves the same way as `_self`.
 *
 * @fontosdk importable
 */
export declare type FdsTarget = string | '_blank' | '_parent' | '_self' | '_top';
/**
 * @remarks
 * The CSS text-transform value to apply, defaults to 'none' by the browser if left
 * unset.
 *
 * @fontosdk importable
 */
export declare type FdsTextTransform = string;
/**
 * @remarks
 * The title displayed in the component, generally presented inside a {@link
 * Heading} component.
 *
 * @fontosdk importable
 */
export declare type FdsTitle = string;
/**
 * @remarks
 * A function that can be called to toggle the {@link Drop} that corresponds to the
 * component.
 *
 * @fontosdk importable
 */
export declare type FdsToggleDrop = () => void;
/**
 * @remarks
 * A function that can be called to toggle the {@link Popover} that corresponds to
 * the component.
 *
 * @fontosdk importable
 */
export declare type FdsTogglePopover = () => void;
/**
 * @remarks
 * The content of the tooltip that is displayed when hovering over the whole
 * component.
 *
 * - string: the textual content of the tooltip
 * - ReactElement: a React Element (instance of a React Component, usually created
 *   with JSX)
 *
 * @fontosdk importable
 */
export declare type FdsTooltipContent = ReactNode;
/**
 * @remarks
 * The CSS value for user-select. The possible values are:
 *
 * - 'none',
 * - 'text'
 *
 * Defaults to 'text'.
 *
 * @fontosdk importable
 */
export declare type FdsUserSelect = 'none' | 'text';
/**
 * @remarks
 * A callback that is called directly after the value(s) of a form component
 * change(s).
 *
 * Use this callback to check the selected value(s) against business rules and to
 * set any feedback for the user based on this.
 *
 * @fontosdk importable
 *
 * @param value - A single value or an array of values, depending on the component being validated.
 *
 * @returns
 */
export declare type FdsValidateCallback = (value: FdsValue | FdsValue[]) => FdsFormFeedback;
/**
 * @remarks
 * The current value of the component. This value should be a valid JavaScript
 * date.
 *
 * @see {@link https://developer.mozilla.org/nl/docs/Web/JavaScript/Reference/Global_Objects/Date}
 *
 * @fontosdk importable
 */
export declare type FdsDateValue = Date;
/**
 * @remarks
 * The current value of the component. This value should be a valid number.
 *
 * @fontosdk importable
 */
export declare type FdsNumberValue = number;
/**
 * @remarks
 * The current value of the component. This value should be true or false.
 *
 * @fontosdk importable
 */
export declare type FdsBooleanValue = boolean;
/**
 * @remarks
 * The current value of the component. This value should be a valid string.
 *
 * @fontosdk importable
 */
export declare type FdsStringValue = string;
/**
 * @remarks
 * The current value of the component. This value will be visualized in the
 * component, often using a human readable label, sometimes using another visual
 * indication (e.g. {@link Checkbox}).
 *
 * Depending on the component, the data type in JavaScript might be restricted
 * further: eg: a {@link TimeSelect} might expect a Date, a {@link TextInput} a
 * string etc.
 *
 * @fontosdk importable
 */
export declare type FdsValue = unknown;
/**
 * @remarks
 * The factor which a virtualized list (like {@link VirtualList}) uses to determine
 * how much of the rendered items should be buffered off-screen. This helps
 * increase the performance of the list by decreasing the amount of render hits
 * that occur.
 *
 * This factor is multiplied by the height of the list. For example, a list being
 * 500 pixels high with a virtualBufferFactor of 2 would result in 1000 pixels
 * worth of items being rendered off-screen on both the top and bottom of the list.
 *
 * @fontosdk importable
 */
export declare type FdsVirtualBufferFactor = number;
/**
 * @remarks
 * The visual to render. When providing a string value, an {@link Icon} will be
 * rendered in the provided connotation color. When providing a component instance,
 * that component instance will be directly used as the visual.
 *
 * @fontosdk importable
 */
export declare type FdsVisual = ReactNode | string;
/**
 * @remarks
 * The width of the component, sets the CSS "width" property.
 *
 * @fontosdk importable
 */
export declare type FdsWidth = number | string;
/**
 * @remarks
 * Parameters received by a {@link FdsRenderBreadcrumbItemCallback}.
 *
 * @fontosdk importable
 */
export declare type FdsRenderBreadcrumbItemCallbackParameters = {
    /**
     * {@inheritDoc FdsKey}
     *
     * @fontosdk
     */
    key: FdsKey;
    /**
     * {@inheritDoc IsDisabled}
     *
     * @fontosdk
     */
    isDisabled: FdsIsDisabled;
    /**
     * {@inheritDoc FdsIsDropOpened}
     *
     * @fontosdk
     */
    isDropOpened: FdsIsDropOpened;
    /**
     * {@inheritDoc FdsIsFirstItem}
     *
     * @fontosdk
     */
    isFirstItem: FdsIsFirstItem;
    /**
     * {@inheritDoc FdsIsLastItem}
     *
     * @fontosdk
     */
    isLastItem: FdsIsLastItem;
    /**
     * @remarks
     * The item from the given items array for which to render a breadcrumb item
     * element.
     *
     * @fontosdk
     */
    item: FdsBreadcrumbItem;
    /**
     * {@inheritDoc FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnClickCallback;
    /**
     * @remarks
     * Make sure to pass this callback prop through to whatever
     * component you return in this function. See {@link FdsOnRefCallback}
     * for more information for more information on refs.
     *
     * @fontosdk
     */
    onRef: FdsOnRefCallback;
};
/**
 * @remarks
 * A callback that is called for every item in the given items array. You should
 * return either a {@link BreadcrumbItemButton} or {@link BreadcrumbItemLink}
 * element depending on which visual style you'd like.
 *
 * Check the fds-playground/breadcrumbs example for more details.
 *
 * @fontosdk importable
 */
export declare type FdsRenderBreadcrumbItemCallback = ({ key, isDisabled, isDropOpened, isFirstItem, isLastItem, item, onClick, onRef, }: FdsRenderBreadcrumbItemCallbackParameters) => JSX.Element;
/**
 * @remarks
 * Parameters received by a {@link FdsRenderTruncatedBreadcrumbMenuItemCallback}.
 *
 * @fontosdk importable
 */
export declare type FdsRenderTruncatedBreadcrumbMenuItemCallbackParameters = {
    /**
     * {@inheritDoc FdsKey}
     *
     * @fontosdk
     */
    key: FdsKey;
    /**
     * {@inheritDoc IsDisabled}
     *
     * @fontosdk
     */
    isDisabled: FdsIsDisabled;
    /**
     * @remarks
     * The item from the given items array for which to render a breadcrumb item
     * element.
     *
     * @fontosdk
     */
    item: FdsBreadcrumbItem;
    /**
     * {@inheritDoc FdsOnClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnClickCallback;
};
/**
 * @remarks
 * Implementing this callback changes the behavior of this component. By default
 * truncated breadcrumb items are hidden from view. As soon as the the amount of
 * horizontal space taken up by the current breadcrumb items exceeds the available
 * width, the items at the beginning (left) are hidden from view until there is
 * enough space. Then another item is prepended with a "…" label. Clicking this
 * item does not do anything.
 *
 * If you implement this callback, the behavior of clicking the first item changes:
 * it now opens a drop with a menu, showing a menu item for each of the truncated
 * breadcrumb items.
 *
 * Check the fds-playground/breadcrumbs example for more details.
 *
 * @fontosdk importable
 */
export declare type FdsRenderTruncatedBreadcrumbMenuItemCallback = ({ key, isDisabled, item, onClick, }: FdsRenderTruncatedBreadcrumbMenuItemCallbackParameters) => JSX.Element;
/**
 * @fontosdk importable
 */
export declare type FdsBreadcrumbItem = {
    /**
     * @fontosdk
     */
    label: FdsLabelValue;
    /**
     * @fontosdk
     */
    isDisabled?: boolean;
    /**
     * @fontosdk
     */
    dropItems?: FdsBreadcrumbItem[];
};
/**
 * @remarks
 * The type of masthead (styling) to use. One of:
 *
 * - "default"
 * - "dark"
 *
 * Defaults to "default".
 *
 * @fontosdk importable
 */
export declare type FdsMastheadType = 'dark' | 'default';
/**
 * @fontosdk importable
 */
export declare type FdsRenderVirtualListItemCallbackParameters = {
    /**
     * {@inheritDoc ../../types#FdsKey}
     *
     * @fontosdk
     */
    key: FdsKey;
    /**
     * {@inheritDoc ../../types#FdsIsHovered}
     *
     * @fontosdk
     */
    isHovered: FdsIsHovered;
    /**
     * {@inheritDoc ../../types#FdsItemWithId}
     *
     * @fontosdk
     */
    item: FdsItemWithId;
    /**
     * @remarks
     * A callback that should be called whenever the item should be
     * remeasured.
     *
     * The initial measurement is done automatically if you
     * implement the onRef callback as described below. If whatever you
     * render does not change it height, you don't have to call this
     * callback.
     *
     * @fontosdk
     */
    measureItem: () => void;
    /**
     * {@inheritDoc ../../types#FdsOnItemClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnItemClickCallback;
    /**
     * {@inheritDoc ../../types#FdsOnItemDoubleClickCallback}
     *
     * @fontosdk
     */
    onDoubleClick: FdsOnItemDoubleClickCallback;
    /**
     * @remarks
     * A callback that should be called whenever the item is done
     * animating and should be removed from the DOM. Should only be
     * used when the "animate" prop is set to true.
     *
     * @fontosdk
     */
    onItemIsRemoved: () => void;
    /**
     * {@inheritDoc ../../types#FdsOnItemMouseEnterCallback}
     *
     * @fontosdk
     */
    onMouseEnter: FdsOnItemMouseEnterCallback;
    /**
     * {@inheritDoc ../../types#FdsOnItemMouseLeaveCallback}
     *
     * @fontosdk
     */
    onMouseLeave: FdsOnItemMouseLeaveCallback;
    /**
     * @remarks
     * Make sure to pass this callback prop through to whatever
     * component you return in this function.
     *
     * Eg. if you return/render a {@link Card}, make sure you do:
     * `<Card onRef={onRef}>`. This ensures the component is measured by
     * VirtualList after it renders. This helps VirtualList in more accurately
     * scrolling items into view and determining the size of the scroll bar. If
     * whatever you render changes it height dynamically, make sure to call
     * measureItem after the new height is applied.
     *
     * See {@link ../../types#FdsOnRefCallback} for more information on refs.
     *
     * @fontosdk
     */
    onRef: FdsOnRefCallback;
};
/**
 * @remarks
 * Parameters passed to {@link FdsRenderVirtualGridItemCallbackParameters}.
 *
 * @fontosdk importable
 */
export declare type FdsRenderVirtualGridItemCallbackParameters = {
    /**
     * {@inheritDoc FdsKey}
     *
     * @fontosdk
     */
    key: FdsKey;
    /**
     * {@inheritDoc FdsItemWithId}
     *
     * @fontosdk
     */
    item: FdsItemWithId;
    /**
     * {@inheritDoc FdsGridItemSize}
     *
     * @fontosdk
     */
    size: FdsGridItemSize;
    /**
     * {@inheritDoc FdsOnItemClickCallback}
     *
     * @fontosdk
     */
    onClick: FdsOnItemClickCallback;
    /**
     * {@inheritDoc FdsOnItemDoubleClickCallback}
     *
     * @fontosdk
     */
    onDoubleClick: FdsOnItemDoubleClickCallback;
};
