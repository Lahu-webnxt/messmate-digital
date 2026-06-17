import { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Trash2, History, Delete, CornerDownLeft } from "lucide-react";

type CalculatorDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CalculatorDialog({ open, onOpenChange }: CalculatorDialogProps) {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const clearAll = useCallback(() => {
    setExpression("");
    setResult("");
  }, []);

  const handleBackspace = useCallback(() => {
    setExpression((prev) => prev.slice(0, -1));
  }, []);

  const appendValue = useCallback((val: string) => {
    setExpression((prev) => {
      // Prevent consecutive operator inputs or leading operators unreasonably
      if (["+", "-", "*", "/"].includes(val) && prev === "") {
        if (val === "-") return "-"; // permit negative signs starting
        return "";
      }
      return prev + val;
    });
  }, []);

  const calculateResult = useCallback(() => {
    if (!expression) return;
    try {
      // Sanitize input strictly to prevent security injection
      const sanitized = expression.replace(/[^0-9+\-*/.()]/g, "");
      if (!sanitized) return;

      // Safe evaluation using new Function
      const evalResult = new Function(`return ${sanitized}`)();

      if (evalResult === undefined || isNaN(evalResult) || !isFinite(evalResult)) {
        setResult("Error");
        return;
      }

      const formattedResult = String(Number(evalResult.toFixed(4)));
      setResult(formattedResult);

      // Save to history
      const historyItem = `${expression} = ${formattedResult}`;
      setHistory((prev) => [historyItem, ...prev.slice(0, 9)]);
    } catch {
      setResult("Error");
    }
  }, [expression]);

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;

      // Ignore input if user is focusing an input fields elsewhere, but calculator dialog is a modal.
      const key = e.key;

      if (key >= "0" && key <= "9") {
        appendValue(key);
      } else if (["+", "-", "*", "/", ".", "(", ")"].includes(key)) {
        e.preventDefault();
        appendValue(key);
      } else if (key === "Enter" || key === "=") {
        e.preventDefault();
        calculateResult();
      } else if (key === "Backspace") {
        e.preventDefault();
        handleBackspace();
      } else if (key === "Escape") {
        // Clear or close handled natively by shadcn
      } else if (key.toLowerCase() === "c") {
        e.preventDefault();
        clearAll();
      }
    },
    [open, appendValue, calculateResult, handleBackspace, clearAll],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);

  const insertHistoryResult = (item: string) => {
    const parts = item.split(" = ");
    if (parts.length === 2) {
      appendValue(parts[1]);
    }
  };

  const keypad = [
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
        className: "bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg",
      },
    ],
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md gap-0 p-0 overflow-hidden border border-border shadow-2xl bg-card/95 backdrop-blur-md rounded-3xl">
        <DialogHeader className="p-4 border-b border-border flex flex-row items-center justify-between">
          <DialogTitle className="text-base font-bold flex items-center gap-2">
            <span>MessMate Calculator</span>
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowHistory((prev) => !prev)}
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            title="Toggle History"
          >
            <History className="h-4.5 w-4.5" />
          </Button>
        </DialogHeader>

        <div className="flex">
          {/* Main Calculator */}
          <div className="flex-1 p-5 flex flex-col gap-4">
            {/* Display */}
            <div className="bg-muted/40 border border-border/60 rounded-2xl p-4 flex flex-col justify-end items-end h-28 select-all">
              <div className="text-sm text-muted-foreground break-all tracking-wide text-right font-mono min-h-[20px] w-full">
                {expression || "0"}
              </div>
              <div className="text-3xl font-extrabold break-all tracking-tight text-right font-mono mt-1 text-foreground min-h-[36px] w-full">
                {result || "0"}
              </div>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-4 gap-2">
              {keypad.map((row, rIdx) =>
                row.map((btn, bIdx) => (
                  <Button
                    key={`${rIdx}-${bIdx}`}
                    onClick={btn.action}
                    className={`h-12 text-sm rounded-xl transition-all shadow-sm active:scale-95 ${btn.className} ${
                      btn.label === "0" ? "" : ""
                    }`}
                    variant="ghost"
                  >
                    {btn.label}
                  </Button>
                )),
              )}
            </div>
          </div>

          {/* History Panel */}
          {showHistory && (
            <div className="w-48 border-l border-border bg-muted/20 flex flex-col animate-in slide-in-from-right duration-200">
              <div className="p-3 border-b border-border flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  History
                </span>
                {history.length > 0 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setHistory([])}
                    className="h-6 w-6 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
              <ScrollArea className="flex-1 h-[290px] p-2">
                {history.length === 0 ? (
                  <div className="h-full flex items-center justify-center p-4 text-center text-xs text-muted-foreground/60 italic mt-12">
                    No recent calculations
                  </div>
                ) : (
                  <div className="flex flex-col gap-1.5 pb-2">
                    {history.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => insertHistoryResult(item)}
                        className="w-full text-right p-2 rounded-lg hover:bg-muted text-xs font-mono text-foreground break-all transition-colors flex flex-col items-end gap-0.5 group"
                        title="Click to insert result"
                      >
                        <span className="text-muted-foreground group-hover:text-foreground text-[10px]">
                          {item.split(" = ")[0]}
                        </span>
                        <span className="font-bold text-primary flex items-center gap-1">
                          {item.split(" = ")[1]}
                          <CornerDownLeft className="h-2.5 w-2.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
