import { i as __toESM } from "../_runtime.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime, i as Slot } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-BkEeRci-.mjs";
import {
  _ as useRouter,
  c as HeadContent,
  d as createRouter,
  f as Outlet,
  g as Link,
  h as createRootRouteWithContext,
  k as redirect,
  l as useRouterState,
  m as createFileRoute,
  p as lazyRouteComponent,
  s as Scripts,
} from "../_libs/@tanstack/react-router+[...].mjs";
import {
  D as Database,
  L as ChevronDown,
  R as ChefHat,
  S as FileText,
  U as Calculator,
  a as Trash2,
  b as History,
  c as Settings,
  j as ClipboardCheck,
  k as CornerDownLeft,
  m as PanelLeft,
  n as Utensils,
  r as Users,
  t as X,
  w as FileChartColumnIncreasing,
  y as LayoutDashboard,
} from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import {
  a as DialogOverlay,
  i as DialogDescription,
  n as DialogClose,
  o as DialogPortal,
  r as DialogContent,
  s as DialogTitle,
  t as Dialog,
} from "../_libs/@radix-ui/react-dialog+[...].mjs";
import {
  c as ScrollArea,
  i as DialogContent$1,
  n as AvatarFallback,
  o as DialogHeader,
  r as Dialog$1,
  s as DialogTitle$1,
  t as Avatar,
} from "./avatar-Bec_EQcO.mjs";
import { t as Root } from "../_libs/radix-ui__react-separator.mjs";
import {
  a as Trigger,
  i as Root3,
  n as Portal,
  r as Provider,
  t as Content2,
} from "../_libs/radix-ui__react-tooltip.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B0gWSNpn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-ouv5vBjm.css";
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
  const [isMobile, setIsMobile] = import_react.useState(void 0);
  import_react.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    mql.addEventListener("change", onChange);
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return !!isMobile;
}
var Separator = import_react.forwardRef(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
      ref,
      decorative,
      orientation,
      className: cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className,
      ),
      ...props,
    }),
);
Separator.displayName = Root.displayName;
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
    className: cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
    ),
    ...props,
    ref,
  }),
);
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom:
          "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right:
          "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm",
      },
    },
    defaultVariants: { side: "right" },
  },
);
var SheetContent = import_react.forwardRef(
  ({ side = "right", className, children, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
          ref,
          className: cn(sheetVariants({ side }), className),
          ...props,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
              className:
                "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                  className: "sr-only",
                  children: "Close",
                }),
              ],
            }),
            children,
          ],
        }),
      ],
    }),
);
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
    ...props,
  });
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props,
  });
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
    ref,
    className: cn("text-lg font-semibold text-foreground", className),
    ...props,
  }),
);
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props,
  }),
);
SheetDescription.displayName = DialogDescription.displayName;
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: cn("animate-pulse rounded-md bg-primary/10", className),
    ...props,
  });
}
var TooltipProvider = Provider;
var Tooltip = Root3;
var TooltipTrigger = Trigger;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
      ref,
      sideOffset,
      className: cn(
        "z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)",
        className,
      ),
      ...props,
    }),
  }),
);
TooltipContent.displayName = Content2.displayName;
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 3600 * 24 * 7;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = import_react.createContext(null);
function useSidebar() {
  const context = import_react.useContext(SidebarContext);
  if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
  return context;
}
var SidebarProvider = import_react.forwardRef(
  (
    {
      defaultOpen = true,
      open: openProp,
      onOpenChange: setOpenProp,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const isMobile = useIsMobile();
    const [openMobile, setOpenMobile] = import_react.useState(false);
    const [_open, _setOpen] = import_react.useState(defaultOpen);
    const open = openProp ?? _open;
    const setOpen = import_react.useCallback(
      (value) => {
        const openState = typeof value === "function" ? value(open) : value;
        if (setOpenProp) setOpenProp(openState);
        else _setOpen(openState);
        document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
      },
      [setOpenProp, open],
    );
    const toggleSidebar = import_react.useCallback(() => {
      return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
    }, [isMobile, setOpen, setOpenMobile]);
    import_react.useEffect(() => {
      const handleKeyDown = (event) => {
        if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          toggleSidebar();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }, [toggleSidebar]);
    const state = open ? "expanded" : "collapsed";
    const contextValue = import_react.useMemo(
      () => ({
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar,
      }),
      [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
    );
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContext.Provider, {
      value: contextValue,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
        delayDuration: 0,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          style: {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          },
          className: cn(
            "group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar",
            className,
          ),
          ref,
          ...props,
          children,
        }),
      }),
    });
  },
);
SidebarProvider.displayName = "SidebarProvider";
var Sidebar = import_react.forwardRef(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "offcanvas",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
    if (collapsible === "none")
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: cn(
          "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
          className,
        ),
        ref,
        ...props,
        children,
      });
    if (isMobile)
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
        open: openMobile,
        onOpenChange: setOpenMobile,
        ...props,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
          "data-sidebar": "sidebar",
          "data-mobile": "true",
          className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
          style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE },
          side,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
              className: "sr-only",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Sidebar" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
                  children: "Displays the mobile sidebar.",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "flex h-full w-full flex-col",
              children,
            }),
          ],
        }),
      });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      ref,
      className: "group peer hidden text-sidebar-foreground md:block",
      "data-state": state,
      "data-collapsible": state === "collapsed" ? collapsible : "",
      "data-variant": variant,
      "data-side": side,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: cn(
            "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear",
            "group-data-[collapsible=offcanvas]:w-0",
            "group-data-[side=right]:rotate-180",
            variant === "floating" || variant === "inset"
              ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]"
              : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
          ),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: cn(
            "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex",
            side === "left"
              ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
              : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
            variant === "floating" || variant === "inset"
              ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]"
              : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
            className,
          ),
          ...props,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            "data-sidebar": "sidebar",
            className:
              "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow",
            children,
          }),
        }),
      ],
    });
  },
);
Sidebar.displayName = "Sidebar";
var SidebarTrigger = import_react.forwardRef(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
    ref,
    "data-sidebar": "trigger",
    variant: "ghost",
    size: "icon",
    className: cn("h-7 w-7", className),
    onClick: (event) => {
      onClick?.(event);
      toggleSidebar();
    },
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeft, {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className: "sr-only",
        children: "Toggle Sidebar",
      }),
    ],
  });
});
SidebarTrigger.displayName = "SidebarTrigger";
var SidebarRail = import_react.forwardRef(({ className, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
    ref,
    "data-sidebar": "rail",
    "aria-label": "Toggle Sidebar",
    tabIndex: -1,
    onClick: toggleSidebar,
    title: "Toggle Sidebar",
    className: cn(
      "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex",
      "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
      "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
      "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar",
      "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
      "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
      className,
    ),
    ...props,
  });
});
SidebarRail.displayName = "SidebarRail";
var SidebarInset = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
    ref,
    className: cn(
      "relative flex w-full flex-1 flex-col bg-background",
      "md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
      className,
    ),
    ...props,
  });
});
SidebarInset.displayName = "SidebarInset";
var SidebarInput = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
    ref,
    "data-sidebar": "input",
    className: cn(
      "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
      className,
    ),
    ...props,
  });
});
SidebarInput.displayName = "SidebarInput";
var SidebarHeader = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    ref,
    "data-sidebar": "header",
    className: cn("flex flex-col gap-2 p-2", className),
    ...props,
  });
});
SidebarHeader.displayName = "SidebarHeader";
var SidebarFooter = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    ref,
    "data-sidebar": "footer",
    className: cn("flex flex-col gap-2 p-2", className),
    ...props,
  });
});
SidebarFooter.displayName = "SidebarFooter";
var SidebarSeparator = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {
    ref,
    "data-sidebar": "separator",
    className: cn("mx-2 w-auto bg-sidebar-border", className),
    ...props,
  });
});
SidebarSeparator.displayName = "SidebarSeparator";
var SidebarContent = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    ref,
    "data-sidebar": "content",
    className: cn(
      "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
      className,
    ),
    ...props,
  });
});
SidebarContent.displayName = "SidebarContent";
var SidebarGroup = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    ref,
    "data-sidebar": "group",
    className: cn("relative flex w-full min-w-0 flex-col p-2", className),
    ...props,
  });
});
SidebarGroup.displayName = "SidebarGroup";
var SidebarGroupLabel = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "div", {
    ref,
    "data-sidebar": "group-label",
    className: cn(
      "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
      "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
      className,
    ),
    ...props,
  });
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
var SidebarGroupAction = import_react.forwardRef(
  ({ className, asChild = false, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
      ref,
      "data-sidebar": "group-action",
      className: cn(
        "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        "after:absolute after:-inset-2 after:md:hidden",
        "group-data-[collapsible=icon]:hidden",
        className,
      ),
      ...props,
    });
  },
);
SidebarGroupAction.displayName = "SidebarGroupAction";
var SidebarGroupContent = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    ref,
    "data-sidebar": "group-content",
    className: cn("w-full text-sm", className),
    ...props,
  }),
);
SidebarGroupContent.displayName = "SidebarGroupContent";
var SidebarMenu = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
    ref,
    "data-sidebar": "menu",
    className: cn("flex w-full min-w-0 flex-col gap-1", className),
    ...props,
  }),
);
SidebarMenu.displayName = "SidebarMenu";
var SidebarMenuItem = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
    ref,
    "data-sidebar": "menu-item",
    className: cn("group/menu-item relative", className),
    ...props,
  }),
);
SidebarMenuItem.displayName = "SidebarMenuItem";
var sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring cursor-pointer transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
var SidebarMenuButton = import_react.forwardRef(
  (
    {
      asChild = false,
      isActive = false,
      variant = "default",
      size = "default",
      tooltip,
      className,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const { isMobile, state } = useSidebar();
    const button = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
      ref,
      "data-sidebar": "menu-button",
      "data-size": size,
      "data-active": isActive,
      className: cn(
        sidebarMenuButtonVariants({
          variant,
          size,
        }),
        className,
      ),
      ...props,
    });
    if (!tooltip) return button;
    if (typeof tooltip === "string") tooltip = { children: tooltip };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
          asChild: true,
          children: button,
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
          side: "right",
          align: "center",
          hidden: state !== "collapsed" || isMobile,
          ...tooltip,
        }),
      ],
    });
  },
);
SidebarMenuButton.displayName = "SidebarMenuButton";
var SidebarMenuAction = import_react.forwardRef(
  ({ className, asChild = false, showOnHover = false, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
      ref,
      "data-sidebar": "menu-action",
      className: cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0",
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
        className,
      ),
      ...props,
    });
  },
);
SidebarMenuAction.displayName = "SidebarMenuAction";
var SidebarMenuBadge = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    ref,
    "data-sidebar": "menu-badge",
    className: cn(
      "pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground",
      "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
      "peer-data-[size=sm]/menu-button:top-1",
      "peer-data-[size=default]/menu-button:top-1.5",
      "peer-data-[size=lg]/menu-button:top-2.5",
      "group-data-[collapsible=icon]:hidden",
      className,
    ),
    ...props,
  }),
);
SidebarMenuBadge.displayName = "SidebarMenuBadge";
var SidebarMenuSkeleton = import_react.forwardRef(
  ({ className, showIcon = false, ...props }, ref) => {
    const width = import_react.useMemo(() => {
      return `${Math.floor(Math.random() * 40) + 50}%`;
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      ref,
      "data-sidebar": "menu-skeleton",
      className: cn("flex h-8 items-center gap-2 rounded-md px-2", className),
      ...props,
      children: [
        showIcon &&
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
            className: "size-4 rounded-md",
            "data-sidebar": "menu-skeleton-icon",
          }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
          className: "h-4 max-w-(--skeleton-width) flex-1",
          "data-sidebar": "menu-skeleton-text",
          style: { "--skeleton-width": width },
        }),
      ],
    });
  },
);
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";
var SidebarMenuSub = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
    ref,
    "data-sidebar": "menu-sub",
    className: cn(
      "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
      "group-data-[collapsible=icon]:hidden",
      className,
    ),
    ...props,
  }),
);
SidebarMenuSub.displayName = "SidebarMenuSub";
var SidebarMenuSubItem = import_react.forwardRef(({ ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
    ref,
    ...props,
  }),
);
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";
var SidebarMenuSubButton = import_react.forwardRef(
  ({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "a", {
      ref,
      "data-sidebar": "menu-sub-button",
      "data-size": size,
      "data-active": isActive,
      className: cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className,
      ),
      ...props,
    });
  },
);
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
function CalculatorDialog({ open, onOpenChange }) {
  const [expression, setExpression] = (0, import_react.useState)("");
  const [result, setResult] = (0, import_react.useState)("");
  const [history, setHistory] = (0, import_react.useState)([]);
  const [showHistory, setShowHistory] = (0, import_react.useState)(false);
  const clearAll = (0, import_react.useCallback)(() => {
    setExpression("");
    setResult("");
  }, []);
  const handleBackspace = (0, import_react.useCallback)(() => {
    setExpression((prev) => prev.slice(0, -1));
  }, []);
  const appendValue = (0, import_react.useCallback)((val) => {
    setExpression((prev) => {
      if (["+", "-", "*", "/"].includes(val) && prev === "") {
        if (val === "-") return "-";
        return "";
      }
      return prev + val;
    });
  }, []);
  const calculateResult = (0, import_react.useCallback)(() => {
    if (!expression) return;
    try {
      const sanitized = expression.replace(/[^0-9+\-*/.()]/g, "");
      if (!sanitized) return;
      const evalResult = new Function(`return ${sanitized}`)();
      if (evalResult === void 0 || isNaN(evalResult) || !isFinite(evalResult)) {
        setResult("Error");
        return;
      }
      const formattedResult = String(Number(evalResult.toFixed(4)));
      setResult(formattedResult);
      const historyItem = `${expression} = ${formattedResult}`;
      setHistory((prev) => [historyItem, ...prev.slice(0, 9)]);
    } catch {
      setResult("Error");
    }
  }, [expression]);
  const handleKeyPress = (0, import_react.useCallback)(
    (e) => {
      if (!open) return;
      const key = e.key;
      if (key >= "0" && key <= "9") appendValue(key);
      else if (["+", "-", "*", "/", ".", "(", ")"].includes(key)) {
        e.preventDefault();
        appendValue(key);
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculateResult();
      } else if (key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      } else if (key === "Escape") {
      } else if (key.toLowerCase() === "c") {
        e.preventDefault();
        clearAll();
      }
    },
    [open, appendValue, calculateResult, handleBackspace, clearAll],
  );
  (0, import_react.useEffect)(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);
  const insertHistoryResult = (item) => {
    const parts = item.split(" = ");
    if (parts.length === 2) appendValue(parts[1]);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog$1, {
    open,
    onOpenChange,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
      className:
        "max-w-md gap-0 p-0 overflow-hidden border border-border shadow-2xl bg-card/95 backdrop-blur-md rounded-3xl",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
          className: "p-4 border-b border-border flex flex-row items-center justify-between",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
              className: "text-base font-bold flex items-center gap-2",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                children: "MessMate Calculator",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              variant: "ghost",
              size: "icon",
              onClick: () => setShowHistory((prev) => !prev),
              className: "h-8 w-8 text-muted-foreground hover:text-foreground",
              title: "Toggle History",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {
                className: "h-4.5 w-4.5",
              }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex-1 p-5 flex flex-col gap-4",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className:
                    "bg-muted/40 border border-border/60 rounded-2xl p-4 flex flex-col justify-end items-end h-28 select-all",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "text-sm text-muted-foreground break-all tracking-wide text-right font-mono min-h-[20px] w-full",
                      children: expression || "0",
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className:
                        "text-3xl font-extrabold break-all tracking-tight text-right font-mono mt-1 text-foreground min-h-[36px] w-full",
                      children: result || "0",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "grid grid-cols-4 gap-2",
                  children: [
                    [
                      {
                        label: "C",
                        action: clearAll,
                        className:
                          "text-amber-500 hover:text-amber-600 bg-amber-500/10 hover:bg-amber-500/20 font-bold",
                      },
                      {
                        label: "(",
                        action: () => appendValue("("),
                        className: "bg-muted hover:bg-muted/80 text-foreground",
                      },
                      {
                        label: ")",
                        action: () => appendValue(")"),
                        className: "bg-muted hover:bg-muted/80 text-foreground",
                      },
                      {
                        label: "÷",
                        action: () => appendValue("/"),
                        className:
                          "text-primary hover:text-primary bg-primary/10 hover:bg-primary/20 font-bold text-lg",
                      },
                    ],
                    [
                      {
                        label: "7",
                        action: () => appendValue("7"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "8",
                        action: () => appendValue("8"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "9",
                        action: () => appendValue("9"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "×",
                        action: () => appendValue("*"),
                        className:
                          "text-primary hover:text-primary bg-primary/10 hover:bg-primary/20 font-bold text-lg",
                      },
                    ],
                    [
                      {
                        label: "4",
                        action: () => appendValue("4"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "5",
                        action: () => appendValue("5"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "6",
                        action: () => appendValue("6"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "−",
                        action: () => appendValue("-"),
                        className:
                          "text-primary hover:text-primary bg-primary/10 hover:bg-primary/20 font-bold text-lg",
                      },
                    ],
                    [
                      {
                        label: "1",
                        action: () => appendValue("1"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "2",
                        action: () => appendValue("2"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "3",
                        action: () => appendValue("3"),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "+",
                        action: () => appendValue("+"),
                        className:
                          "text-primary hover:text-primary bg-primary/10 hover:bg-primary/20 font-bold text-lg",
                      },
                    ],
                    [
                      {
                        label: "0",
                        action: () => appendValue("0"),
                        className: "bg-background hover:bg-muted text-foreground col-span-1",
                      },
                      {
                        label: ".",
                        action: () => appendValue("."),
                        className: "bg-background hover:bg-muted text-foreground",
                      },
                      {
                        label: "⌫",
                        action: handleBackspace,
                        className:
                          "bg-background hover:bg-muted text-foreground text-base font-semibold flex items-center justify-center",
                      },
                      {
                        label: "=",
                        action: calculateResult,
                        className:
                          "bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg",
                      },
                    ],
                  ].map((row, rIdx) =>
                    row.map((btn, bIdx) =>
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        Button,
                        {
                          onClick: btn.action,
                          className: `h-12 text-sm rounded-xl transition-all shadow-sm active:scale-95 ${btn.className} ${btn.label === "0" ? "" : ""}`,
                          variant: "ghost",
                          children: btn.label,
                        },
                        `${rIdx}-${bIdx}`,
                      ),
                    ),
                  ),
                }),
              ],
            }),
            showHistory &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className:
                  "w-48 border-l border-border bg-muted/20 flex flex-col animate-in slide-in-from-right duration-200",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "p-3 border-b border-border flex items-center justify-between",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                        className:
                          "text-xs font-bold text-muted-foreground uppercase tracking-wider",
                        children: "History",
                      }),
                      history.length > 0 &&
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                          variant: "ghost",
                          size: "icon",
                          onClick: () => setHistory([]),
                          className: "h-6 w-6 text-muted-foreground hover:text-destructive",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
                            className: "h-3.5 w-3.5",
                          }),
                        }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
                    className: "flex-1 h-[290px] p-2",
                    children:
                      history.length === 0
                        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className:
                              "h-full flex items-center justify-center p-4 text-center text-xs text-muted-foreground/60 italic mt-12",
                            children: "No recent calculations",
                          })
                        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "flex flex-col gap-1.5 pb-2",
                            children: history.map((item, idx) =>
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                "button",
                                {
                                  onClick: () => insertHistoryResult(item),
                                  className:
                                    "w-full text-right p-2 rounded-lg hover:bg-muted text-xs font-mono text-foreground break-all transition-colors flex flex-col items-end gap-0.5 group",
                                  title: "Click to insert result",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                      className:
                                        "text-muted-foreground group-hover:text-foreground text-[10px]",
                                      children: item.split(" = ")[0],
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                      className: "font-bold text-primary flex items-center gap-1",
                                      children: [
                                        item.split(" = ")[1],
                                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                          CornerDownLeft,
                                          {
                                            className:
                                              "h-2.5 w-2.5 opacity-0 group-hover:opacity-100 transition-opacity",
                                          },
                                        ),
                                      ],
                                    }),
                                  ],
                                },
                                idx,
                              ),
                            ),
                          }),
                  }),
                ],
              }),
          ],
        }),
      ],
    }),
  });
}
var items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Members",
    url: "/members",
    icon: Users,
  },
  {
    title: "Attendance",
    url: "/attendance",
    icon: ClipboardCheck,
  },
  {
    title: "Reports",
    url: "/reports",
    icon: FileChartColumnIncreasing,
  },
  {
    title: "Meal Summary",
    url: "/meal-summary",
    icon: Utensils,
  },
  {
    title: "Billing",
    url: "/billing",
    icon: FileText,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "Backup & Export",
    url: "/backup",
    icon: Database,
  },
];
function AppSidebar() {
  const [calcOpen, setCalcOpen] = (0, import_react.useState)(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url) => pathname === url || (url === "/members" && pathname === "/");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sidebar, {
    collapsible: "icon",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarHeader, {
        className: "border-b border-sidebar-border",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center gap-3 px-2 py-3",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className:
                "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-md",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChefHat, {
                className: "h-5 w-5",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "min-w-0 group-data-[collapsible=icon]:hidden",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "truncate text-base font-bold text-sidebar-foreground",
                  children: "MessMate",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "truncate text-[11px] text-sidebar-foreground/60",
                  children: "Manage Attendance System",
                }),
              ],
            }),
          ],
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContent, {
        className: "px-2 pt-3",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroup, {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, {
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarMenu, {
              className: "gap-1",
              children: [
                items.map((item) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                    SidebarMenuItem,
                    {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuButton, {
                        asChild: true,
                        isActive: isActive(item.url),
                        tooltip: item.title,
                        className:
                          "h-10 data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground data-[active=true]:font-semibold",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
                          to: item.url,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
                              className: "h-4 w-4",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                              children: item.title,
                            }),
                          ],
                        }),
                      }),
                    },
                    item.url,
                  ),
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  SidebarMenuItem,
                  {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarMenuButton, {
                      tooltip: "Calculator",
                      onClick: () => setCalcOpen(true),
                      className:
                        "h-10 text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, {
                          className: "h-4 w-4",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          children: "Calculator",
                        }),
                      ],
                    }),
                  },
                  "calculator",
                ),
              ],
            }),
          }),
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarFooter, {
        className: "border-t border-sidebar-border",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex items-center gap-3 px-2 py-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
              className: "h-9 w-9 shrink-0",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, {
                className:
                  "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-xs font-semibold",
                children: "AU",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "min-w-0 flex-1 group-data-[collapsible=icon]:hidden",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "truncate text-sm font-medium text-sidebar-foreground",
                  children: "Admin User",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "truncate text-[11px] text-sidebar-foreground/60",
                  children: "Mess Manager",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
              className:
                "h-4 w-4 shrink-0 text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden",
            }),
          ],
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalculatorDialog, {
        open: calcOpen,
        onOpenChange: setCalcOpen,
      }),
    ],
  });
}
var Toaster$1 = ({ ...props }) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
    className: "toaster group",
    toastOptions: {
      classNames: {
        toast:
          "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
        description: "group-[.toast]:text-muted-foreground",
        actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
        cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
      },
    },
    ...props,
  });
};
function NotFoundComponent() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-7xl font-bold text-foreground",
          children: "404",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
          className: "mt-4 text-xl font-semibold text-foreground",
          children: "Page not found",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "The page you're looking for doesn't exist or has been moved.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          className: "mt-6",
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
            to: "/",
            className:
              "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
            children: "Go home",
          }),
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "max-w-md text-center",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
          className: "text-xl font-semibold tracking-tight text-foreground",
          children: "This page didn't load",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "Something went wrong. Try refreshing or head back home.",
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "mt-6 flex flex-wrap justify-center gap-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: () => {
                router.invalidate();
                reset();
              },
              className:
                "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
              children: "Try again",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
              href: "/",
              className:
                "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-accent",
              children: "Go home",
            }),
          ],
        }),
      ],
    }),
  });
}
var Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title: "MessMate — Mess Attendance System" },
      {
        name: "description",
        content:
          "Digital mess attendance notebook. Track lunch and dinner attendance for every member.",
      },
      {
        property: "og:title",
        content: "MessMate — Mess Attendance System",
      },
      {
        property: "og:description",
        content: "Digital mess attendance notebook for managers.",
      },
      {
        property: "og:type",
        content: "website",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: styles_default,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
    lang: "en",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", {
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
        children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})],
      }),
    ],
  });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
    client: queryClient,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarProvider, {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex min-h-screen w-full bg-background",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "flex min-w-0 flex-1 flex-col",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className:
                    "flex h-12 items-center border-b border-border bg-card/50 px-3 lg:hidden",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarTrigger, {}),
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
                  className: "flex-1 min-w-0",
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
          richColors: true,
          position: "top-right",
        }),
      ],
    }),
  });
}
var $$splitComponentImporter$7 = () => import("./settings-Esqrq0YR.mjs");
var Route$8 = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component"),
});
var $$splitComponentImporter$6 = () => import("./reports-DnRZtrYr.mjs");
var Route$7 = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component"),
});
var $$splitComponentImporter$5 = () => import("./members-0QUS4qh9.mjs");
var Route$6 = createFileRoute("/members")({
  head: () => ({
    meta: [
      { title: "Members — MessMate" },
      {
        name: "description",
        content: "Manage mess members and their daily attendance notebook.",
      },
    ],
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component"),
});
var $$splitComponentImporter$4 = () => import("./meal-summary-G5v9ahpC.mjs");
var Route$5 = createFileRoute("/meal-summary")({
  head: () => ({ meta: [{ title: "Meal Summary — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
});
var $$splitComponentImporter$3 = () => import("./dashboard-CEseAKSi.mjs");
var Route$4 = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
});
var $$splitComponentImporter$2 = () => import("./billing-Df4dnFuX.mjs");
var Route$3 = createFileRoute("/billing")({
  head: () => ({ meta: [{ title: "Billing — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component"),
});
var $$splitComponentImporter$1 = () => import("./backup-DDhsCSS5.mjs");
var Route$2 = createFileRoute("/backup")({
  head: () => ({ meta: [{ title: "Backup & Export — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
});
var $$splitComponentImporter = () => import("./attendance-CodC3HS-.mjs");
var Route$1 = createFileRoute("/attendance")({
  head: () => ({ meta: [{ title: "Attendance — MessMate" }] }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
});
var Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/members" });
  },
});
var SettingsRoute = Route$8.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => Route$9,
});
var ReportsRoute = Route$7.update({
  id: "/reports",
  path: "/reports",
  getParentRoute: () => Route$9,
});
var MembersRoute = Route$6.update({
  id: "/members",
  path: "/members",
  getParentRoute: () => Route$9,
});
var MealSummaryRoute = Route$5.update({
  id: "/meal-summary",
  path: "/meal-summary",
  getParentRoute: () => Route$9,
});
var DashboardRoute = Route$4.update({
  id: "/dashboard",
  path: "/dashboard",
  getParentRoute: () => Route$9,
});
var BillingRoute = Route$3.update({
  id: "/billing",
  path: "/billing",
  getParentRoute: () => Route$9,
});
var BackupRoute = Route$2.update({
  id: "/backup",
  path: "/backup",
  getParentRoute: () => Route$9,
});
var AttendanceRoute = Route$1.update({
  id: "/attendance",
  path: "/attendance",
  getParentRoute: () => Route$9,
});
var rootRouteChildren = {
  IndexRoute: Route.update({
    id: "/",
    path: "/",
    getParentRoute: () => Route$9,
  }),
  AttendanceRoute,
  BackupRoute,
  BillingRoute,
  DashboardRoute,
  MealSummaryRoute,
  MembersRoute,
  ReportsRoute,
  SettingsRoute,
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
  return createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });
};
//#endregion
export { getRouter };
