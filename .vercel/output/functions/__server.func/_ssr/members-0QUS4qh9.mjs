import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { n as buttonVariants, t as Button } from "./button-BkEeRci-.mjs";
import {
  A as Coffee,
  B as CheckCheck,
  C as FileDown,
  F as ChevronRight,
  H as CalendarDays,
  I as ChevronLeft,
  L as ChevronDown,
  P as ChevronUp,
  T as EllipsisVertical,
  d as Sandwich,
  f as Plus,
  g as Minus,
  n as Utensils,
  p as Phone,
  s as Soup,
  t as X,
  u as Search,
  w as FileChartColumnIncreasing,
  x as Funnel,
  z as Check,
} from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-DfnFyk78.mjs";
import {
  i as initials,
  n as downloadCSV,
  r as formatDateISO,
  t as avatarColor,
} from "./format-DTeq1AeP.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import {
  i as useQueryClient,
  n as useQuery,
  t as useMutation,
} from "../_libs/tanstack__react-query.mjs";
import {
  a as DialogFooter,
  c as ScrollArea,
  i as DialogContent,
  n as AvatarFallback,
  o as DialogHeader,
  r as Dialog,
  s as DialogTitle,
  t as Avatar,
} from "./avatar-Bec_EQcO.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import {
  i as Trigger,
  n as Portal,
  r as Root2,
  t as Content2,
} from "../_libs/@radix-ui/react-popover+[...].mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
import {
  a as SelectItemIndicator,
  c as SelectPortal,
  d as SelectSeparator$1,
  f as SelectTrigger$1,
  i as SelectItem$1,
  l as SelectScrollDownButton$1,
  m as SelectViewport,
  n as SelectContent$1,
  o as SelectItemText,
  p as SelectValue$1,
  r as SelectIcon,
  s as SelectLabel$1,
  t as Select$1,
  u as SelectScrollUpButton$1,
} from "../_libs/@radix-ui/react-select+[...].mjs";
import {
  i as Trigger$1,
  n as List,
  r as Root2$1,
  t as Content,
} from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/members-0QUS4qh9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(
  ({ className, align = "center", sideOffset = 4, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
        ref,
        align,
        sideOffset,
        className: cn(
          "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)",
          className,
        ),
        ...props,
      }),
    }),
);
PopoverContent.displayName = Content2.displayName;
function Calendar$1({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  formatters,
  components,
  ...props
}) {
  const defaultClassNames = getDefaultClassNames();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
    showOutsideDays,
    className: cn(
      "bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
      String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
      String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
      className,
    ),
    captionLayout,
    formatters: {
      formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
      ...formatters,
    },
    classNames: {
      root: cn("w-fit", defaultClassNames.root),
      months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
      month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
      nav: cn(
        "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
        defaultClassNames.nav,
      ),
      button_previous: cn(
        buttonVariants({ variant: buttonVariant }),
        "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50",
        defaultClassNames.button_previous,
      ),
      button_next: cn(
        buttonVariants({ variant: buttonVariant }),
        "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50",
        defaultClassNames.button_next,
      ),
      month_caption: cn(
        "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
        defaultClassNames.month_caption,
      ),
      dropdowns: cn(
        "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
        defaultClassNames.dropdowns,
      ),
      dropdown_root: cn(
        "has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border",
        defaultClassNames.dropdown_root,
      ),
      dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
      caption_label: cn(
        "select-none font-medium",
        captionLayout === "label"
          ? "text-sm"
          : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5",
        defaultClassNames.caption_label,
      ),
      table: "w-full border-collapse",
      weekdays: cn("flex", defaultClassNames.weekdays),
      weekday: cn(
        "text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal",
        defaultClassNames.weekday,
      ),
      week: cn("mt-2 flex w-full", defaultClassNames.week),
      week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
      week_number: cn(
        "text-muted-foreground select-none text-[0.8rem]",
        defaultClassNames.week_number,
      ),
      day: cn(
        "group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md",
        defaultClassNames.day,
      ),
      range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
      range_middle: cn("rounded-none", defaultClassNames.range_middle),
      range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
      today: cn(
        "bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none",
        defaultClassNames.today,
      ),
      outside: cn(
        "text-muted-foreground aria-selected:text-muted-foreground",
        defaultClassNames.outside,
      ),
      disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
      hidden: cn("invisible", defaultClassNames.hidden),
      ...classNames,
    },
    components: {
      Root: ({ className, rootRef, ...props }) => {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          "data-slot": "calendar",
          ref: rootRef,
          className: cn(className),
          ...props,
        });
      },
      Chevron: ({ className, orientation, ...props }) => {
        if (orientation === "left")
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
            className: cn("size-4", className),
            ...props,
          });
        if (orientation === "right")
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
            className: cn("size-4", className),
            ...props,
          });
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
          className: cn("size-4", className),
          ...props,
        });
      },
      DayButton: CalendarDayButton,
      WeekNumber: ({ children, ...props }) => {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
          ...props,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "flex size-(--cell-size) items-center justify-center text-center",
            children,
          }),
        });
      },
      ...components,
    },
    ...props,
  });
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
  const defaultClassNames = getDefaultClassNames();
  const ref = import_react.useRef(null);
  import_react.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
    ref,
    variant: "ghost",
    size: "icon",
    "data-day": day.date.toLocaleDateString(),
    "data-selected-single":
      modifiers.selected &&
      !modifiers.range_start &&
      !modifiers.range_end &&
      !modifiers.range_middle,
    "data-range-start": modifiers.range_start,
    "data-range-end": modifiers.range_end,
    "data-range-middle": modifiers.range_middle,
    className: cn(
      "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70",
      defaultClassNames.day,
      className,
    ),
    ...props,
  });
}
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
    ref,
    className: cn(
      "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      className,
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
        asChild: true,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
          className: "h-4 w-4 opacity-50",
        }),
      }),
    ],
  }),
);
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" }),
  }),
);
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1", className),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" }),
  }),
);
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(
  ({ className, children, position = "popper", ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, {
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
        ref,
        className: cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className,
        ),
        position,
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
            className: cn(
              "p-1",
              position === "popper" &&
                "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
            ),
            children,
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {}),
        ],
      }),
    }),
);
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
    ref,
    className: cn("px-2 py-1.5 text-sm font-semibold", className),
    ...props,
  }),
);
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className,
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }),
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children }),
    ],
  }),
);
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
    ref,
    className: cn("-mx-1 my-1 h-px bg-muted", className),
    ...props,
  }),
);
SelectSeparator.displayName = SelectSeparator$1.displayName;
var Tabs = Root2$1;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
    ref,
    className: cn(
      "inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground",
      className,
    ),
    ...props,
  }),
);
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger$1, {
    ref,
    className: cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow",
      className,
    ),
    ...props,
  }),
);
TabsTrigger.displayName = Trigger$1.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
    ref,
    className: cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    ),
    ...props,
  }),
);
TabsContent.displayName = Content.displayName;
function MembersPage() {
  const qc = useQueryClient();
  const [search, setSearch] = (0, import_react.useState)("");
  const [selectedId, setSelectedId] = (0, import_react.useState)(null);
  const [today, setToday] = (0, import_react.useState)(/* @__PURE__ */ new Date());
  const [viewMeal, setViewMeal] = (0, import_react.useState)("breakfast");
  const [viewMonth, setViewMonth] = (0, import_react.useState)(() => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(1);
    return d;
  });
  const [addOpen, setAddOpen] = (0, import_react.useState)(false);
  const [summaryOpen, setSummaryOpen] = (0, import_react.useState)(false);
  const { data: members = [] } = useQuery({
    queryKey: ["members"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("members")
        .select("*")
        .order("created_at", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
  const filtered = (0, import_react.useMemo)(() => {
    const q = search.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.mobile.toLowerCase().includes(q) ||
        m.room_number.toLowerCase().includes(q) ||
        (m.member_code ?? "").toLowerCase().includes(q),
    );
  }, [members, search]);
  (0, import_react.useEffect)(() => {
    if (!selectedId && filtered.length > 0) setSelectedId(filtered[0].id);
  }, [filtered, selectedId]);
  const selected = members.find((m) => m.id === selectedId) ?? null;
  const monthStart = (0, import_react.useMemo)(() => formatDateISO(viewMonth), [viewMonth]);
  const monthEnd = (0, import_react.useMemo)(() => {
    const d = new Date(viewMonth);
    d.setMonth(d.getMonth() + 1);
    d.setDate(0);
    return formatDateISO(d);
  }, [viewMonth]);
  const { data: monthAttendance = [] } = useQuery({
    queryKey: ["attendance", selectedId, monthStart, monthEnd],
    enabled: !!selectedId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .eq("member_id", selectedId)
        .gte("date", monthStart)
        .lte("date", monthEnd)
        .order("date", { ascending: true });
      if (error) throw error;
      return data;
    },
  });
  const { data: allAttendance = [] } = useQuery({
    queryKey: ["attendance-all", selectedId],
    enabled: !!selectedId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("attendance")
        .select("*")
        .eq("member_id", selectedId);
      if (error) throw error;
      return data;
    },
  });
  const stats = (0, import_react.useMemo)(() => {
    const breakfastDays = allAttendance.filter((a) => a.breakfast_status === "present").length;
    const lunchDays = allAttendance.filter((a) => a.lunch_status === "present").length;
    const dinnerDays = allAttendance.filter((a) => a.dinner_status === "present").length;
    const total = breakfastDays + lunchDays + dinnerDays;
    const possible = allAttendance.reduce((acc, a) => {
      if (!selected) return acc;
      const plan = selected.meal_plan;
      const isB = ["breakfast", "breakfast_lunch", "breakfast_dinner", "all"].includes(plan);
      const isL = ["lunch", "both", "breakfast_lunch", "all"].includes(plan);
      const isD = ["dinner", "both", "breakfast_dinner", "all"].includes(plan);
      const slots = (isB ? 1 : 0) + (isL ? 1 : 0) + (isD ? 1 : 0);
      return (
        acc +
        ((isB && a.breakfast_status !== "not_marked" ? 1 : 0) +
          (isL && a.lunch_status !== "not_marked" ? 1 : 0) +
          (isD && a.dinner_status !== "not_marked" ? 1 : 0) >
        0
          ? slots
          : 0)
      );
    }, 0);
    const present = allAttendance.reduce((acc, a) => {
      if (!selected) return acc;
      const plan = selected.meal_plan;
      const isB = ["breakfast", "breakfast_lunch", "breakfast_dinner", "all"].includes(plan);
      const isL = ["lunch", "both", "breakfast_lunch", "all"].includes(plan);
      const isD = ["dinner", "both", "breakfast_dinner", "all"].includes(plan);
      return (
        acc +
        (isB && a.breakfast_status === "present" ? 1 : 0) +
        (isL && a.lunch_status === "present" ? 1 : 0) +
        (isD && a.dinner_status === "present" ? 1 : 0)
      );
    }, 0);
    return {
      breakfastDays,
      lunchDays,
      dinnerDays,
      total,
      pct: possible > 0 ? Math.round((present / possible) * 100) : 0,
    };
  }, [allAttendance, selected]);
  const monthRows = (0, import_react.useMemo)(() => {
    const rows = [];
    const d = new Date(viewMonth);
    d.setDate(1);
    const m = d.getMonth();
    while (d.getMonth() === m) {
      const iso = formatDateISO(d);
      rows.push({
        date: new Date(d),
        iso,
        record: monthAttendance.find((a) => a.date === iso),
      });
      d.setDate(d.getDate() + 1);
    }
    return rows;
  }, [viewMonth, monthAttendance]);
  const setMark = useMutation({
    mutationFn: async (vars) => {
      const payload = {
        member_id: vars.memberId,
        date: vars.date,
        updated_at: /* @__PURE__ */ new Date().toISOString(),
        ...(vars.field === "breakfast_status"
          ? { breakfast_status: vars.value }
          : vars.field === "lunch_status"
            ? { lunch_status: vars.value }
            : { dinner_status: vars.value }),
      };
      const { error } = await supabase
        .from("attendance")
        .upsert(payload, { onConflict: "member_id,date" });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["attendance-all"] });
    },
    onError: (e) => toast.error(e.message),
  });
  const markAllPresent = useMutation({
    mutationFn: async () => {
      const iso = formatDateISO(today);
      const rows = members.map((m) => ({
        member_id: m.id,
        date: iso,
        breakfast_status: ["breakfast", "breakfast_lunch", "breakfast_dinner", "all"].includes(
          m.meal_plan,
        )
          ? "present"
          : "not_marked",
        lunch_status: ["lunch", "both", "breakfast_lunch", "all"].includes(m.meal_plan)
          ? "present"
          : "not_marked",
        dinner_status: ["dinner", "both", "breakfast_dinner", "all"].includes(m.meal_plan)
          ? "present"
          : "not_marked",
        updated_at: /* @__PURE__ */ new Date().toISOString(),
      }));
      const { error } = await supabase
        .from("attendance")
        .upsert(rows, { onConflict: "member_id,date" });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("All members marked present for today");
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["attendance-all"] });
    },
    onError: (e) => toast.error(e.message),
  });
  const exportPDF = () => {
    if (!selected) return;
    window.print();
  };
  const exportCSV = () => {
    if (!selected) return;
    const rows = [["Date", "Day", "Breakfast", "Lunch", "Dinner", "Remarks"]];
    monthRows.forEach((r) => {
      rows.push([
        r.date.toLocaleDateString("en-GB"),
        r.date.toLocaleDateString("en-US", { weekday: "short" }),
        r.record?.breakfast_status ?? "not_marked",
        r.record?.lunch_status ?? "not_marked",
        r.record?.dinner_status ?? "not_marked",
        r.record?.remarks ?? "",
      ]);
    });
    downloadCSV(`${selected.name}-${monthStart}.csv`, rows);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex h-[calc(100vh-0px)] min-h-screen flex-col",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
        className:
          "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card px-4 py-4 sm:px-6 lg:flex lg:flex-wrap",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "min-w-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                className: "truncate text-2xl font-bold tracking-tight",
                children: "Members",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                className: "text-sm text-muted-foreground",
                children: "Manage members and their attendance",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex flex-wrap items-center gap-2 lg:ml-auto",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
                    asChild: true,
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                      variant: "outline",
                      className: "gap-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
                          className: "h-4 w-4",
                        }),
                        today.toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
                          className: "h-3.5 w-3.5 opacity-60",
                        }),
                      ],
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
                    className: "w-auto p-0",
                    align: "end",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
                      mode: "single",
                      selected: today,
                      onSelect: (d) => d && setToday(d),
                    }),
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
                value: viewMeal,
                onValueChange: (v) => setViewMeal(v),
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
                  className: "bg-muted",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
                      value: "breakfast",
                      className: "gap-1.5 data-[state=active]:text-[oklch(var(--breakfast))]",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, {
                          className: "h-4 w-4",
                        }),
                        "Breakfast",
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
                      value: "lunch",
                      className: "gap-1.5 data-[state=active]:text-[oklch(var(--lunch))]",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Soup, { className: "h-4 w-4" }),
                        "Lunch",
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
                      value: "dinner",
                      className: "gap-1.5 data-[state=active]:text-[oklch(var(--dinner))]",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sandwich, {
                          className: "h-4 w-4",
                        }),
                        "Dinner",
                      ],
                    }),
                  ],
                }),
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                onClick: () => markAllPresent.mutate(),
                disabled: markAllPresent.isPending,
                className: "gap-2 bg-success text-success-foreground hover:bg-success/90",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, { className: "h-4 w-4" }),
                  " Mark All Present",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                variant: "outline",
                size: "icon",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, {
                  className: "h-4 w-4",
                }),
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "grid flex-1 min-h-0 grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-[380px_minmax(0,1fr)]",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
            className:
              "flex min-h-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "relative flex-1",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
                        className:
                          "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                        value: search,
                        onChange: (e) => setSearch(e.target.value),
                        placeholder: "Search by name, mobile or room no...",
                        className: "h-10 pl-9",
                      }),
                    ],
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                    variant: "outline",
                    size: "icon",
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
                      className: "h-4 w-4",
                    }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                    onClick: () => setAddOpen(true),
                    className: "gap-1.5",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }),
                      "Add",
                    ],
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "mt-3 text-xs font-medium text-muted-foreground",
                children: [
                  "Total Members: ",
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                    className: "text-foreground",
                    children: members.length,
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
                className: "mt-3 -mx-2 flex-1 px-2",
                children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
                  className: "flex flex-col gap-2 pb-2",
                  children: [
                    filtered.map((m) => {
                      const active = m.id === selectedId;
                      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                        "li",
                        {
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                            onClick: () => setSelectedId(m.id),
                            className: cn(
                              "grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-transparent p-3 text-left transition-all",
                              active
                                ? "border-primary/40 bg-accent shadow-sm"
                                : "hover:bg-muted/60",
                            ),
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
                                className: "h-10 w-10 shrink-0",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  AvatarFallback,
                                  {
                                    className: cn("text-xs font-semibold", avatarColor(m.id)),
                                    children: initials(m.name),
                                  },
                                ),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                    className: "truncate text-sm font-semibold",
                                    children: m.name,
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className: "truncate text-xs text-muted-foreground",
                                    children: [
                                      m.mobile,
                                      " ",
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                                        className: "mx-1.5 opacity-50",
                                        children: "•",
                                      }),
                                      " ",
                                      m.room_number,
                                    ],
                                  }),
                                ],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
                                className: cn(
                                  "h-4 w-4 shrink-0 transition-colors",
                                  active ? "text-primary" : "text-muted-foreground/40",
                                ),
                              }),
                            ],
                          }),
                        },
                        m.id,
                      );
                    }),
                    filtered.length === 0 &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
                        className: "px-2 py-8 text-center text-sm text-muted-foreground",
                        children: "No members found.",
                      }),
                  ],
                }),
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
            className:
              "relative flex min-h-0 flex-col rounded-2xl border border-border bg-[var(--notebook)] shadow-sm pl-8",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                className: "notebook-rings absolute inset-y-0 left-0 w-8 z-20 pointer-events-none",
              }),
              selected
                ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "grid grid-cols-1 gap-4 border-b border-border p-5 lg:grid-cols-[minmax(0,1fr)_auto]",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex min-w-0 items-start gap-4",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
                                className: "h-14 w-14 shrink-0",
                                children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                  AvatarFallback,
                                  {
                                    className: cn("text-base font-bold", avatarColor(selected.id)),
                                    children: initials(selected.name),
                                  },
                                ),
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className: "min-w-0",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                    className: "truncate text-xl font-bold",
                                    children: selected.name,
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className:
                                      "mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                        className: "inline-flex items-center gap-1.5",
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
                                            className: "h-3.5 w-3.5",
                                          }),
                                          selected.mobile,
                                        ],
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                        children: ["Room No. ", selected.room_number],
                                      }),
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className: "mt-0.5 text-xs text-muted-foreground",
                                    children: [
                                      "Member Since: ",
                                      new Date(selected.join_date).toLocaleDateString("en-GB", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                                        className:
                                          "ml-2 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-foreground",
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Utensils, {
                                            className: "h-3 w-3",
                                          }),
                                          " ",
                                          selected.meal_plan,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "grid grid-cols-2 gap-2 sm:grid-cols-5",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
                                label: "Breakfast",
                                value: stats.breakfastDays,
                                accent: "text-[oklch(var(--breakfast))]",
                                bg: "bg-yellow-50",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
                                label: "Lunch",
                                value: stats.lunchDays,
                                accent: "text-[oklch(var(--lunch))]",
                                bg: "bg-orange-50",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
                                label: "Dinner",
                                value: stats.dinnerDays,
                                accent: "text-[oklch(var(--dinner))]",
                                bg: "bg-blue-50",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
                                label: "Total Meals",
                                value: stats.total,
                                accent: "text-emerald-700",
                                bg: "bg-emerald-50",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
                                label: "Attendance",
                                value: `${stats.pct}%`,
                                accent: "text-amber-700",
                                bg: "bg-amber-50",
                              }),
                            ],
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "flex items-center justify-between border-b border-border px-5 py-3",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            variant: "ghost",
                            size: "icon",
                            onClick: () => {
                              const d = new Date(viewMonth);
                              d.setMonth(d.getMonth() - 1);
                              setViewMonth(d);
                            },
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
                              className: "h-4 w-4",
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                            className: "text-sm font-semibold",
                            children: viewMonth.toLocaleDateString("en-US", {
                              month: "long",
                              year: "numeric",
                            }),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
                            variant: "ghost",
                            size: "icon",
                            onClick: () => {
                              const d = new Date(viewMonth);
                              d.setMonth(d.getMonth() + 1);
                              setViewMonth(d);
                            },
                            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
                              className: "h-4 w-4",
                            }),
                          }),
                        ],
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "relative min-h-0 flex-1 overflow-hidden",
                        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
                          className: "h-full",
                          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "notebook-paper pl-4 pr-4 pb-6",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                className:
                                  "sticky top-0 z-10 grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] border-b border-border bg-card/95 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground backdrop-blur",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                    children: "Date",
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className:
                                      "inline-flex items-center gap-1.5 text-[oklch(var(--breakfast))]",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coffee, {
                                        className: "h-3.5 w-3.5",
                                      }),
                                      "Breakfast",
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className:
                                      "inline-flex items-center gap-1.5 text-[oklch(var(--lunch))]",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Soup, {
                                        className: "h-3.5 w-3.5",
                                      }),
                                      "Lunch",
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                    className:
                                      "inline-flex items-center gap-1.5 text-[oklch(var(--dinner))]",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sandwich, {
                                        className: "h-3.5 w-3.5",
                                      }),
                                      "Dinner",
                                    ],
                                  }),
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                    children: "Remarks",
                                  }),
                                ],
                              }),
                              monthRows.map((row) => {
                                const isSun = row.date.getDay() === 0;
                                const breakfastEnabled = [
                                  "breakfast",
                                  "breakfast_lunch",
                                  "breakfast_dinner",
                                  "all",
                                ].includes(selected.meal_plan);
                                const lunchEnabled = [
                                  "lunch",
                                  "both",
                                  "breakfast_lunch",
                                  "all",
                                ].includes(selected.meal_plan);
                                const dinnerEnabled = [
                                  "dinner",
                                  "both",
                                  "breakfast_dinner",
                                  "all",
                                ].includes(selected.meal_plan);
                                return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                                  "div",
                                  {
                                    className:
                                      "grid grid-cols-[120px_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] items-center border-b border-[oklch(var(--notebook-line))] py-2 text-sm",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                                        className: cn(
                                          "font-medium",
                                          isSun && "text-muted-foreground",
                                        ),
                                        children: [
                                          row.date.toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                          }),
                                          ", ",
                                          row.date.toLocaleDateString("en-US", {
                                            weekday: "short",
                                          }),
                                        ],
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCell, {
                                        status: breakfastEnabled
                                          ? (row.record?.breakfast_status ?? "not_marked")
                                          : "not_marked",
                                        disabled: !breakfastEnabled,
                                        onChange: (v) =>
                                          setMark.mutate({
                                            memberId: selected.id,
                                            date: row.iso,
                                            field: "breakfast_status",
                                            value: v,
                                          }),
                                        weeklyOff: isSun && !breakfastEnabled,
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCell, {
                                        status: lunchEnabled
                                          ? (row.record?.lunch_status ?? "not_marked")
                                          : "not_marked",
                                        disabled: !lunchEnabled,
                                        onChange: (v) =>
                                          setMark.mutate({
                                            memberId: selected.id,
                                            date: row.iso,
                                            field: "lunch_status",
                                            value: v,
                                          }),
                                        weeklyOff: isSun && !lunchEnabled,
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusCell, {
                                        status: dinnerEnabled
                                          ? (row.record?.dinner_status ?? "not_marked")
                                          : "not_marked",
                                        disabled: !dinnerEnabled,
                                        onChange: (v) =>
                                          setMark.mutate({
                                            memberId: selected.id,
                                            date: row.iso,
                                            field: "dinner_status",
                                            value: v,
                                          }),
                                        weeklyOff: isSun && !dinnerEnabled,
                                      }),
                                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                                        className: "truncate text-xs text-muted-foreground",
                                        children:
                                          isSun && !row.record
                                            ? "Weekly Off"
                                            : (row.record?.remarks ?? "—"),
                                      }),
                                    ],
                                  },
                                  row.iso,
                                );
                              }),
                            ],
                          }),
                        }),
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className:
                          "grid grid-cols-1 items-center gap-3 border-t border-border p-4 lg:grid-cols-[minmax(0,1fr)_auto]",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className:
                              "flex flex-wrap items-center gap-4 text-xs text-muted-foreground",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
                                color: "bg-success",
                                label: "Present",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
                                color: "bg-destructive",
                                label: "Absent",
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
                                color: "bg-muted-foreground/30",
                                label: "Not Applicable",
                              }),
                            ],
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                variant: "outline",
                                className: "gap-2",
                                onClick: () => setSummaryOpen(true),
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                                    FileChartColumnIncreasing,
                                    { className: "h-4 w-4" },
                                  ),
                                  " View Monthly Summary",
                                ],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                variant: "outline",
                                className: "gap-2",
                                onClick: exportCSV,
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
                                    className: "h-4 w-4",
                                  }),
                                  " Export CSV",
                                ],
                              }),
                              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
                                variant: "outline",
                                className: "gap-2",
                                onClick: exportPDF,
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, {
                                    className: "h-4 w-4",
                                  }),
                                  " Export PDF",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  })
                : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                    className: "grid flex-1 place-items-center text-sm text-muted-foreground",
                    children: "Select a member",
                  }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddMemberDialog, {
        open: addOpen,
        onOpenChange: setAddOpen,
        onCreated: () => qc.invalidateQueries({ queryKey: ["members"] }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthlySummaryDialog, {
        open: summaryOpen,
        onOpenChange: setSummaryOpen,
        member: selected,
        rows: monthRows,
        stats,
      }),
    ],
  });
}
function StatCard({ label, value, accent, bg }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: cn("rounded-xl border border-border px-3 py-2 text-center", bg),
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: cn("text-2xl font-bold leading-tight", accent),
        children: value,
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
        children: label,
      }),
    ],
  });
}
function Legend({ color, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
    className: "inline-flex items-center gap-1.5",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className: cn("inline-block h-2.5 w-2.5 rounded-full", color),
      }),
      label,
    ],
  });
}
function StatusCell({ status, disabled, weeklyOff, onChange }) {
  if (disabled)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "text-xs text-muted-foreground",
      children: weeklyOff ? "—" : "N/A",
    });
  const next = status === "not_marked" ? "present" : status === "present" ? "absent" : "not_marked";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
    onClick: () => onChange(next),
    className: cn(
      "inline-flex w-fit items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-all",
      status === "present" && "border-success/30 bg-success/10 text-success",
      status === "absent" && "border-destructive/30 bg-destructive/10 text-destructive",
      status === "not_marked" &&
        "border-dashed border-muted-foreground/30 bg-transparent text-muted-foreground hover:bg-muted",
    ),
    children: [
      status === "present" &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }),
            "Present",
          ],
        }),
      status === "absent" &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }),
            "Absent",
          ],
        }),
      status === "not_marked" &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, {
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3.5 w-3.5" }),
            "Mark",
          ],
        }),
    ],
  });
}
function AddMemberDialog({ open, onOpenChange, onCreated }) {
  const [form, setForm] = (0, import_react.useState)({
    name: "",
    mobile: "",
    room_number: "",
    meal_plan: "both",
  });
  const [saving, setSaving] = (0, import_react.useState)(false);
  const save = async () => {
    if (!form.name || !form.mobile || !form.room_number) {
      toast.error("All fields required");
      return;
    }
    setSaving(true);
    const { error } = await supabase.from("members").insert({
      name: form.name,
      mobile: form.mobile,
      room_number: form.room_number,
      meal_plan: form.meal_plan,
    });
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Member added");
    setForm({
      name: "",
      mobile: "",
      room_number: "",
      meal_plan: "both",
    });
    onCreated();
    onOpenChange(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
    open,
    onOpenChange,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
            children: "Add Member",
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "grid gap-4 py-2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid gap-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Name" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                  value: form.name,
                  onChange: (e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    }),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid grid-cols-2 gap-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "grid gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Mobile" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                      value: form.mobile,
                      onChange: (e) =>
                        setForm({
                          ...form,
                          mobile: e.target.value,
                        }),
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "grid gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Room No." }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                      value: form.room_number,
                      onChange: (e) =>
                        setForm({
                          ...form,
                          room_number: e.target.value,
                        }),
                    }),
                  ],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "grid gap-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Meal Plan" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
                  value: form.meal_plan,
                  onValueChange: (v) =>
                    setForm({
                      ...form,
                      meal_plan: v,
                    }),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}),
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "breakfast",
                          children: "Breakfast only",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "lunch",
                          children: "Lunch only",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "dinner",
                          children: "Dinner only",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "both",
                          children: "Both (Lunch & Dinner)",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "breakfast_lunch",
                          children: "Breakfast & Lunch",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "breakfast_dinner",
                          children: "Breakfast & Dinner",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
                          value: "all",
                          children: "All (Breakfast, Lunch & Dinner)",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              variant: "outline",
              onClick: () => onOpenChange(false),
              children: "Cancel",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
              onClick: save,
              disabled: saving,
              children: saving ? "Saving..." : "Add Member",
            }),
          ],
        }),
      ],
    }),
  });
}
function MonthlySummaryDialog({ open, onOpenChange, member, rows, stats }) {
  if (!member) return null;
  const breakfastPresent = rows.filter((r) => r.record?.breakfast_status === "present").length;
  const breakfastAbsent = rows.filter((r) => r.record?.breakfast_status === "absent").length;
  const lunchPresent = rows.filter((r) => r.record?.lunch_status === "present").length;
  const lunchAbsent = rows.filter((r) => r.record?.lunch_status === "absent").length;
  const dinnerPresent = rows.filter((r) => r.record?.dinner_status === "present").length;
  const dinnerAbsent = rows.filter((r) => r.record?.dinner_status === "absent").length;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
    open,
    onOpenChange,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
      className: "max-w-lg",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
            children: [member.name, " — Monthly Summary"],
          }),
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "grid grid-cols-3 gap-3 py-2 text-sm",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "rounded-lg border border-border p-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "text-xs uppercase tracking-wide text-muted-foreground",
                  children: "Breakfast (this month)",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "mt-1 flex items-baseline gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-2xl font-bold text-success",
                      children: breakfastPresent,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-xs text-muted-foreground",
                      children: "present",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "text-xs text-destructive",
                  children: [breakfastAbsent, " absent"],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "rounded-lg border border-border p-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "text-xs uppercase tracking-wide text-muted-foreground",
                  children: "Lunch (this month)",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "mt-1 flex items-baseline gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-2xl font-bold text-success",
                      children: lunchPresent,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-xs text-muted-foreground",
                      children: "present",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "text-xs text-destructive",
                  children: [lunchAbsent, " absent"],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "rounded-lg border border-border p-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                  className: "text-xs uppercase tracking-wide text-muted-foreground",
                  children: "Dinner (this month)",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "mt-1 flex items-baseline gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-2xl font-bold text-success",
                      children: dinnerPresent,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-xs text-muted-foreground",
                      children: "present",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "text-xs text-destructive",
                  children: [dinnerAbsent, " absent"],
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "col-span-3 grid grid-cols-4 gap-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "rounded-lg bg-muted/60 p-3 text-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-xl font-bold",
                      children: stats.breakfastDays,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-[11px] uppercase text-muted-foreground",
                      children: "Lifetime Breakfast",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "rounded-lg bg-muted/60 p-3 text-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-xl font-bold",
                      children: stats.lunchDays,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-[11px] uppercase text-muted-foreground",
                      children: "Lifetime Lunch",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "rounded-lg bg-muted/60 p-3 text-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-xl font-bold",
                      children: stats.dinnerDays,
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-[11px] uppercase text-muted-foreground",
                      children: "Lifetime Dinner",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "rounded-lg bg-muted/60 p-3 text-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "text-xl font-bold",
                      children: [stats.pct, "%"],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                      className: "text-[11px] uppercase text-muted-foreground",
                      children: "Attendance",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
//#endregion
export { MembersPage as component };
