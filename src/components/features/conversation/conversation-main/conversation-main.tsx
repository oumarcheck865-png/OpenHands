/* eslint-disable i18next/no-literal-string */
import { useEffect, useState } from "react";
import { Eye, PanelsRightBottom } from "lucide-react";
import { cn } from "#/utils/utils";
import { ChatInterfaceWrapper } from "./chat-interface-wrapper";
import { ConversationTabContent } from "../conversation-tabs/conversation-tab-content/conversation-tab-content";
import { ConversationNameWithStatus } from "../conversation-name-with-status";
import { ConversationTabs } from "../conversation-tabs/conversation-tabs";
import { ResizeHandle } from "../../../ui/resize-handle";
import { useResizablePanels } from "#/hooks/use-resizable-panels";
import { useConversationStore } from "#/stores/conversation-store";
import {
  useBreakpoint,
  SIDEBAR_RAIL_COLLAPSE_MAX_WIDTH,
} from "#/hooks/use-breakpoint";
import { SidebarMobileMenuToggle } from "#/components/features/sidebar/sidebar-mobile-menu-toggle";

function getDesktopTabPanelClass(isRightPanelShown: boolean) {
  return isRightPanelShown
    ? "translate-x-0 opacity-100"
    : "w-0 translate-x-full opacity-0";
}

function ConversationModeSwitch({
  isDeveloperMode,
  onToggle,
}: {
  isDeveloperMode: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDeveloperMode}
      className={cn(
        "mr-2 inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition-all",
        isDeveloperMode
          ? "border-[var(--oh-border)] bg-[var(--oh-surface)] text-foreground shadow-sm"
          : "border-brand/30 bg-brand/10 text-brand-soft hover:bg-brand/15",
      )}
      title={
        isDeveloperMode
          ? "Developer mode: tools, files, terminal, browser, logs and planner are visible"
          : "User mode: focus on chat, preview, progress and result"
      }
    >
      {isDeveloperMode ? <PanelsRightBottom size={14} /> : <Eye size={14} />}
      <span className="hidden sm:inline">
        {isDeveloperMode ? "Developer" : "User mode"}
      </span>
    </button>
  );
}

function LivePreviewRail() {
  return (
    <aside className="hidden h-full min-w-[280px] max-w-[380px] flex-1 flex-col border-l border-[var(--oh-border)] bg-[var(--oh-surface)]/75 xl:flex">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-[var(--oh-border)] px-4">
        <span className="text-xs font-medium text-foreground">
          Live preview
        </span>
        <span className="rounded-full border border-brand/25 bg-brand/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-brand-soft">
          Auto
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
        <div className="overflow-hidden rounded-2xl border border-[var(--oh-border)] bg-base shadow-xl">
          <div className="flex h-8 items-center gap-1.5 border-b border-[var(--oh-border)] px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
            <span className="ml-2 truncate text-[11px] text-text-dim">
              preview.local
            </span>
          </div>
          <div className="space-y-3 p-4">
            <div className="h-24 rounded-xl bg-gradient-to-br from-brand/25 via-brand/10 to-transparent" />
            <div className="h-3 w-2/3 rounded-full bg-white/15" />
            <div className="h-3 w-full rounded-full bg-white/10" />
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-14 rounded-lg bg-white/8" />
              <div className="h-14 rounded-lg bg-white/8" />
              <div className="h-14 rounded-lg bg-white/8" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--oh-border)] bg-base/60 p-4">
          <p className="text-xs font-medium text-foreground">Progression</p>
          <ol className="mt-3 space-y-2 text-xs text-text-secondary">
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" /> Agent
              connected
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-soft" /> Waiting
              for the next runnable build
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-white/25" /> Result will
              appear here
            </li>
          </ol>
        </div>
      </div>
    </aside>
  );
}

export function ConversationMain() {
  const isMobile = useBreakpoint();
  const isSidebarRailHidden = useBreakpoint(SIDEBAR_RAIL_COLLAPSE_MAX_WIDTH);
  const { isRightPanelShown, setIsRightPanelShown, setHasRightPanelToggled } =
    useConversationStore();
  const [isDeveloperMode, setIsDeveloperMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.localStorage.getItem("openhands-conversation-mode") === "developer"
    );
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      "openhands-conversation-mode",
      isDeveloperMode ? "developer" : "user",
    );
    if (!isMobile) {
      setIsRightPanelShown(isDeveloperMode);
      setHasRightPanelToggled(isDeveloperMode);
    }
  }, [
    isDeveloperMode,
    isMobile,
    setHasRightPanelToggled,
    setIsRightPanelShown,
  ]);

  const { leftWidth, rightWidth, isDragging, containerRef, handleMouseDown } =
    useResizablePanels({
      defaultLeftWidth: 50,
      minLeftWidth: 30,
      maxLeftWidth: 80,
      storageKey: "desktop-layout-panel-width",
    });

  return (
    <div
      className={cn(
        isMobile
          ? "relative min-h-0 flex-1 flex flex-col"
          : "h-full flex flex-col overflow-hidden",
      )}
    >
      <div
        ref={containerRef}
        className={cn(
          "flex flex-1 overflow-hidden",
          isMobile ? "flex-col" : "transition-all duration-300 ease-in-out",
        )}
        style={
          !isMobile
            ? { transitionProperty: isDragging ? "none" : "all" }
            : undefined
        }
      >
        <div
          className={cn(
            "flex flex-col bg-base overflow-hidden",
            isMobile ? "flex-1" : "transition-all duration-300 ease-in-out",
          )}
          style={
            !isMobile
              ? {
                  width: isRightPanelShown
                    ? `${leftWidth}%`
                    : isDeveloperMode
                      ? "100%"
                      : "min(100%, 920px)",
                  transitionProperty: isDragging ? "none" : "all",
                }
              : undefined
          }
        >
          <div
            data-testid="chat-pane-header"
            className={cn(
              "flex h-10 min-h-10 shrink-0 items-center border-b border-transparent",
              !isDeveloperMode && !isMobile && "border-[var(--oh-border)]/60",
              isSidebarRailHidden && "gap-2 pl-2.5",
            )}
          >
            {isSidebarRailHidden ? <SidebarMobileMenuToggle /> : null}
            <div className="min-w-0 flex-1">
              <ConversationNameWithStatus />
            </div>
            <ConversationModeSwitch
              isDeveloperMode={isDeveloperMode}
              onToggle={() => setIsDeveloperMode((value) => !value)}
            />
          </div>
          <div className="flex-1 min-h-0 flex flex-col">
            <ChatInterfaceWrapper
              isRightPanelShown={!isMobile && isRightPanelShown}
            />
          </div>
        </div>

        {!isMobile && isDeveloperMode && isRightPanelShown && (
          <ResizeHandle onMouseDown={handleMouseDown} isDragging={isDragging} />
        )}

        {!isMobile && isDeveloperMode && (
          <div
            className={cn(
              "transition-all duration-300 ease-in-out overflow-hidden",
              getDesktopTabPanelClass(isRightPanelShown),
            )}
            style={{
              width: isRightPanelShown ? `${rightWidth}%` : "0%",
              transitionProperty: isDragging ? "opacity, transform" : "all",
            }}
          >
            <div className="flex h-full w-full flex-col">
              <div className="flex flex-col flex-1 min-h-0 bg-[var(--oh-surface)] border-l border-[var(--oh-border)] overflow-hidden">
                <div
                  data-testid="tabs-pane-header"
                  className="flex shrink-0 flex-col border-b border-[var(--oh-border)]"
                >
                  <ConversationTabs isPanelResizing={isDragging} />
                </div>
                <div className="flex-1 min-h-0 flex flex-col">
                  <ConversationTabContent />
                </div>
              </div>
            </div>
          </div>
        )}
        {!isMobile && !isDeveloperMode ? <LivePreviewRail /> : null}
      </div>
    </div>
  );
}
