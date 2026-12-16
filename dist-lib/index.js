import "./styles.css";
import { clsx as e } from "clsx";
import { twMerge as t } from "tailwind-merge";
import n, { createContext as r, useCallback as i, useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { AlertTriangle as f, Angry as p, Calendar as m, Camera as h, Check as g, CheckCircle2 as _, ChevronDown as v, ChevronLeft as y, ChevronRight as b, ChevronUp as x, ChevronsLeft as S, ChevronsRight as C, Eye as w, EyeOff as T, File as E, FileSpreadsheet as D, FileText as O, Filter as k, Frown as A, Home as ee, Image as j, Info as M, Laugh as N, Loader2 as P, Meh as F, Minus as te, MoreVertical as I, Plus as L, RefreshCw as R, RotateCw as z, Search as ne, ShieldAlert as re, Smile as ie, Star as B, Trash2 as ae, Upload as V, X as oe, XCircle as se, ZoomIn as H, ZoomOut as ce } from "lucide-react";
import { Fragment as U, jsx as W, jsxs as G } from "react/jsx-runtime";
import { createPortal as K, flushSync as q } from "react-dom";
import le, { Toaster as J } from "react-hot-toast";
// src/utils/cn.ts
function Y(...n) {
	return t(e(n));
}
// src/components/ui/Accordion.tsx
var ue = {
	sm: "px-3 py-2 text-[length:var(--font-size-sm)]",
	md: "px-3.5 py-2.5 text-[length:var(--font-size-base)]",
	lg: "px-4 py-3.5 text-[length:var(--font-size-md)]"
}, de = ({ items: e, appearance: t = "bordered", multiple: n = !1, defaultOpen: r = [], toggleIcon: i = "chevron", iconPosition: a = "right", size: o = "md", className: s = "" }) => {
	let [c, l] = d(r), u = (e) => {
		l((t) => t.includes(e) ? t.filter((t) => t !== e) : n ? [...t, e] : [e]);
	}, f = t === "separated" || t === "primary";
	return /* @__PURE__ */ W("div", {
		className: Y(f ? "flex flex-col gap-2" : "overflow-hidden", t === "bordered" && "rounded border border-line divide-y divide-line", t === "soft" && "rounded bg-surface-subtle divide-y divide-line-subtle", t === "flush" && "divide-y divide-line-subtle border-y border-line-subtle", s),
		children: e.map((e) => {
			let n = c.includes(e.id), r = e.icon, s = /* @__PURE__ */ W(i === "plus" ? n ? te : L : v, {
				size: 16,
				className: Y("shrink-0 transition-transform duration-150", i === "chevron" && n && "rotate-180", t === "primary" && n ? "text-white" : "text-ink-muted")
			});
			return /* @__PURE__ */ G("div", {
				className: Y(f && "overflow-hidden rounded border", t === "separated" && "border-line shadow-xs", t === "primary" && (n ? "border-primary" : "border-line")),
				children: [/* @__PURE__ */ G("button", {
					type: "button",
					disabled: e.disabled,
					onClick: () => u(e.id),
					"aria-expanded": n,
					className: Y("flex w-full cursor-pointer items-center gap-2.5 text-left font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50", ue[o], t === "flush" && "px-0", t === "primary" && n ? "bg-primary text-white" : Y("text-ink hover:bg-surface-subtle", n && t !== "flush" && "bg-surface-subtle"), t === "soft" && "hover:bg-surface-muted"),
					children: [
						a === "left" && s,
						r && /* @__PURE__ */ W(r, {
							size: 16,
							className: Y("shrink-0", t === "primary" && n ? "text-white" : "text-primary")
						}),
						/* @__PURE__ */ G("span", {
							className: "flex min-w-0 flex-1 flex-col",
							children: [/* @__PURE__ */ W("span", { children: e.title }), e.subtitle && /* @__PURE__ */ W("span", {
								className: Y("text-[length:var(--font-size-xs)] font-normal", t === "primary" && n ? "text-white/80" : "text-ink-muted"),
								children: e.subtitle
							})]
						}),
						a === "right" && s
					]
				}), /* @__PURE__ */ W("div", {
					className: Y("grid transition-[grid-template-rows] duration-150 ease-out", n ? "grid-rows-[1fr]" : "grid-rows-[0fr]"),
					children: /* @__PURE__ */ W("div", {
						className: "overflow-hidden",
						children: /* @__PURE__ */ W("div", {
							className: Y("text-[length:var(--font-size-base)] leading-5 text-ink-secondary", ue[o], "pt-1", t === "flush" && "px-0", n && f && "border-t border-line-subtle pt-2.5"),
							children: e.content
						})
					})
				})]
			}, e.id);
		})
	});
}, X = {
	primary: "bg-primary text-white border-primary",
	secondary: "bg-secondary text-white border-secondary",
	success: "bg-success text-white border-success",
	warning: "bg-warning text-warning-on-solid border-warning",
	danger: "bg-danger text-white border-danger",
	info: "bg-info text-white border-info",
	dark: "bg-surface-dark text-white border-surface-dark"
}, Z = {
	primary: "bg-primary-soft text-primary border-primary-border",
	secondary: "bg-surface-muted text-ink-secondary border-line",
	success: "bg-success-soft text-success-text border-success-border",
	warning: "bg-warning-soft text-warning-text border-warning-soft-border",
	danger: "bg-danger-soft text-danger-text border-danger-border",
	info: "bg-info-soft text-info border-info-border",
	dark: "bg-surface-dark-soft text-ink border-line-dark"
}, Q = {
	primary: "bg-white text-primary border-primary",
	secondary: "bg-white text-ink-muted border-secondary",
	success: "bg-white text-success-text border-success",
	warning: "bg-white text-warning-text border-warning-border",
	danger: "bg-white text-danger-text border-danger",
	info: "bg-white text-info border-info",
	dark: "bg-white text-ink border-surface-dark"
}, fe = {
	primary: "border-l-primary hover:border-primary",
	secondary: "border-l-secondary hover:border-secondary",
	success: "border-l-success hover:border-success",
	warning: "border-l-warning hover:border-warning",
	danger: "border-l-danger hover:border-danger",
	info: "border-l-info hover:border-info",
	dark: "border-l-surface-dark hover:border-surface-dark"
}, $ = {
	primary: "bg-primary",
	secondary: "bg-secondary",
	success: "bg-success",
	warning: "bg-warning",
	danger: "bg-danger",
	info: "bg-info",
	dark: "bg-surface-dark"
}, pe = {
	primary: M,
	secondary: M,
	success: _,
	warning: f,
	danger: se,
	info: M,
	dark: M
}, me = "var(--radius-toast-alert)";
function he({ variant: e = "info", appearance: t = "soft", title: n, children: r, icon: i, closable: a = !1, onClose: o, actions: s, size: c = "md", banner: l = !1, className: u }) {
	let [f, p] = d(!1);
	if (f) return null;
	let m = i === !1 ? null : i ?? pe[e], h = {
		soft: Z[e],
		solid: X[e],
		outline: Q[e],
		accent: Y("bg-white text-ink border-line border-l-4 transition-colors", fe[e])
	}[t];
	return /* @__PURE__ */ G("div", {
		role: "alert",
		className: Y("relative flex items-start gap-2.5 overflow-hidden border text-[length:var(--font-size-base)]", c === "sm" ? "px-2.5 py-1.5" : "px-3 py-2.5", t === "accent" && "pl-3", l && (t === "accent" ? "border-r-0" : "border-x-0"), h, u),
		style: l ? void 0 : { borderRadius: me },
		children: [
			m && /* @__PURE__ */ W(m, {
				size: c === "sm" ? 15 : 17,
				className: "mt-px shrink-0"
			}),
			/* @__PURE__ */ G("div", {
				className: "flex min-w-0 flex-1 flex-col gap-1",
				children: [
					n && /* @__PURE__ */ W("div", {
						className: "font-semibold",
						children: n
					}),
					r && /* @__PURE__ */ W("div", {
						className: Y(n && t !== "solid" && "opacity-90"),
						children: r
					}),
					s && /* @__PURE__ */ W("div", {
						className: "mt-1 flex flex-wrap items-center gap-2",
						children: s
					})
				]
			}),
			a && /* @__PURE__ */ W("button", {
				type: "button",
				onClick: () => {
					p(!0), o?.();
				},
				title: "Close",
				className: "shrink-0 cursor-pointer rounded p-0.5 opacity-60 transition-opacity hover:opacity-100",
				children: /* @__PURE__ */ W(oe, { size: c === "sm" ? 14 : 16 })
			})
		]
	});
}
// src/hooks/useMountTransition.ts
function ge(e, t = 150) {
	let [n, r] = d(e), [i, a] = d(!1);
	return c(() => {
		let n, i;
		return e ? (r(!0), n = requestAnimationFrame(() => {
			a(!0);
		})) : (a(!1), i = setTimeout(() => {
			r(!1);
		}, t)), () => {
			cancelAnimationFrame(n), clearTimeout(i);
		};
	}, [e, t]), {
		mounted: n,
		active: i
	};
}
// src/components/ui/Input.tsx
var _e = n.forwardRef(({ label: e, error: t, required: r, multiline: i = !1, className: a = "", inputClassName: o = "", rows: s = 3, icon: c, rightElement: l, allowEnterSubmit: u = !1, clearable: d, onClear: f, inputMode: p, appearance: h = "outline", inputSize: g = "md", pill: _ = !1, prefixText: v, suffixText: y, success: b, hint: x, openPickerOnClick: S = !0, showDateFormat: C = !1, ...E }, D) => {
	let [O, k] = n.useState(!1), [A, ee] = n.useState(!1), j = n.useRef(null), M = n.useRef(!1), N = n.useCallback((e) => {
		j.current = e, typeof D == "function" ? D(e) : D && (D.current = e);
	}, [D]), P = E.type === "number" || E.type === "date" || E.type === "time" || E.type === "tel" ? "font-numeric" : "", F = E.disabled || E.readOnly ? "bg-surface-muted text-ink-secondary cursor-not-allowed" : h === "filled" ? "bg-surface-muted text-ink" : "bg-white text-ink", te = t ? "border-danger" : b ? "border-success" : h === "filled" ? "border-transparent" : "border-line-input hover:border-line-input-hover", I = h === "underline" ? "border-b" : `border ${_ ? "rounded-full" : "rounded"}`, L = `${v ? "rounded-l-none" : ""} ${y ? "rounded-r-none" : ""}`, R = {
		sm: "text-[length:var(--font-size-sm)]",
		md: "text-[length:var(--font-size-base)]",
		lg: "text-[length:var(--font-size-md)]"
	}[g], z = `flex items-center px-2.5 border border-line-input bg-surface-muted ${R} text-ink-secondary whitespace-nowrap self-stretch`, ne = `w-full min-w-0 ${I} ${te} ${L} ${F} ${R} focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus transition-all placeholder:text-ink-light ${P} ${o}`, re = E.type === "date" || E.type === "time", ie = !i && E.type === "password", B = E.value !== void 0 && E.value !== null && String(E.value).length > 0, ae = ie ? A ? "text" : "password" : re && !B && !O && !C ? "text" : E.type, V = E.placeholder || (E.type === "date" ? "Select date" : E.type === "time" ? "Select time" : void 0), se = d && B && !E.disabled && !E.readOnly ? /* @__PURE__ */ W("button", {
		type: "button",
		onClick: f,
		className: "p-1 text-ink-light hover:text-ink transition-colors rounded focus:outline-none cursor-pointer",
		tabIndex: -1,
		children: /* @__PURE__ */ W(oe, { size: 14 })
	}) : null, H = ie ? /* @__PURE__ */ W("button", {
		type: "button",
		onMouseDown: (e) => e.preventDefault(),
		onClick: () => ee((e) => !e),
		disabled: E.disabled,
		"aria-label": A ? "Hide password" : "Show password",
		title: A ? "Hide password" : "Show password",
		className: "p-1 text-ink-light hover:text-ink transition-colors rounded focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
		tabIndex: -1,
		children: W(A ? T : w, { size: 15 })
	}) : null, ce = !i && E.type === "date" ? /* @__PURE__ */ W("button", {
		type: "button",
		onMouseDown: (e) => e.preventDefault(),
		onClick: () => {
			let e = j.current;
			if (e) {
				if (M.current) M.current = !1, e.blur();
				else {
					q(() => e.focus());
					try {
						e.showPicker?.();
					} catch {}
					M.current = !0;
				}
			}
		},
		disabled: E.disabled || E.readOnly,
		"aria-label": "Open calendar",
		className: "p-1 text-ink-muted hover:text-ink transition-colors rounded focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
		tabIndex: -1,
		children: /* @__PURE__ */ W(m, { size: 16 })
	}) : null, U = [
		se,
		H,
		ce
	].filter(Boolean).length, K = l || (U > 0 ? /* @__PURE__ */ G("div", {
		className: "flex items-center gap-0.5",
		children: [
			se,
			H,
			ce
		]
	}) : null), le = i ? "left-3" : {
		sm: "left-1",
		md: "left-[7px]",
		lg: "left-3"
	}[g], J = i ? "pl-9" : {
		sm: "pl-[26px]",
		md: "pl-[31px]",
		lg: "pl-9"
	}[g], Y = c ? J : re ? "px-2.5" : "px-3", ue = K ? !l && U > 1 ? "pr-14" : "pr-9" : re ? "px-2.5" : "px-3", de = i ? "py-2" : {
		sm: "h-6",
		md: "h-[30px]",
		lg: "h-10"
	}[g], X = p || (E.type === "number" ? "decimal" : E.type === "tel" ? "tel" : E.type === "email" ? "email" : E.type === "search" ? "search" : void 0), Z = (e) => {
		!i && e.key === "Enter" && !u && e.preventDefault(), E.onKeyDown && E.onKeyDown(e);
	}, { value: Q, type: fe, ...$ } = E, pe = Q === null ? "" : Q;
	return /* @__PURE__ */ G("div", {
		className: `flex flex-col ${a}`,
		children: [
			e && /* @__PURE__ */ G("label", {
				className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
				children: [
					e,
					" ",
					r && /* @__PURE__ */ W("span", {
						className: "text-danger",
						children: "*"
					})
				]
			}),
			/* @__PURE__ */ G("div", {
				className: "relative w-full flex items-center",
				children: [
					v && /* @__PURE__ */ W("span", {
						className: `${z} rounded-l border-r-0`,
						children: v
					}),
					c && /* @__PURE__ */ W("div", {
						className: `absolute ${le} ${i ? "top-3" : "top-1/2 -translate-y-1/2"} text-ink-light pointer-events-none flex items-center`,
						children: /* @__PURE__ */ W(c, {
							size: 16,
							strokeWidth: 2,
							className: "mr-[2px]"
						})
					}),
					i ? /* @__PURE__ */ W("textarea", {
						ref: D,
						rows: s,
						className: `${ne} ${Y} ${ue} ${de}`,
						...$,
						value: pe,
						onKeyDown: Z
					}) : /* @__PURE__ */ W("input", {
						ref: N,
						inputMode: X,
						type: ae,
						placeholder: V,
						className: `${ne} ${Y} ${ue} ${de}`,
						...$,
						value: pe,
						onKeyDown: Z,
						onChange: E.onChange ? (e) => {
							M.current = !1, E.onChange(e);
						} : void 0,
						onMouseDown: (e) => {
							M.current = !1, re && !B && !O && k(!0), E.onMouseDown && E.onMouseDown(e);
						},
						onFocus: (e) => {
							re && k(!0), E.onFocus && E.onFocus(e);
						},
						onBlur: (e) => {
							M.current = !1, re && k(!1), E.onBlur && E.onBlur(e);
						},
						onClick: (e) => {
							if (re && S && e.currentTarget.showPicker) try {
								e.currentTarget.showPicker();
							} catch {}
							E.onClick && E.onClick(e);
						}
					}),
					y && /* @__PURE__ */ W("span", {
						className: `${z} rounded-r border-l-0`,
						children: y
					}),
					K && /* @__PURE__ */ W("div", {
						className: "absolute right-0 top-0 bottom-0 flex items-center pr-2",
						children: K
					})
				]
			}),
			t && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-danger mt-1",
				children: t
			}),
			!t && b && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-success-text mt-1",
				children: b
			}),
			!t && !b && x && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-ink-muted mt-1",
				children: x
			})
		]
	});
});
_e.displayName = "Input";
// src/components/ui/AutocompleteInput.tsx
var ve = ({ label: e, value: t, onChange: n, suggestions: r = [], placeholder: i, icon: a, className: s = "", required: c, error: l, minLength: f = 3, multiline: p = !1, rows: m = 3 }) => {
	let [h, _] = d(!1), [v, y] = d(-1), [x, S] = d(null), C = u(null), w = u(null), { mounted: T, active: E } = ge(h), D = (r || []).filter((e) => !t || e.toLowerCase().includes(t.toLowerCase())), O = () => {
		if (C.current) {
			let e = C.current.querySelector("input, textarea")?.getBoundingClientRect() || C.current.getBoundingClientRect(), t = window.innerHeight - e.bottom < 240 && e.top > 240;
			S({
				top: t ? e.top : e.bottom,
				left: e.left,
				width: e.width,
				isUpwards: t
			});
		}
	};
	o(() => {
		let e = (e) => {
			if (C.current && !C.current.contains(e.target)) {
				let t = document.getElementById("autocomplete-portal");
				t && !t.contains(e.target) && _(!1);
			}
		};
		return h && (O(), document.addEventListener("mousedown", e), window.addEventListener("scroll", O, !0), window.addEventListener("resize", O)), () => {
			document.removeEventListener("mousedown", e), window.removeEventListener("scroll", O, !0), window.removeEventListener("resize", O);
		};
	}, [h]), o(() => {
		y(-1), h && O();
	}, [t, h]);
	let k = (e) => {
		if (h && D.length !== 0) switch (e.key) {
			case "ArrowDown":
				e.preventDefault(), y((e) => e < D.length - 1 ? e + 1 : e);
				break;
			case "ArrowUp":
				e.preventDefault(), y((e) => e > 0 ? e - 1 : e);
				break;
			case "Enter":
				v >= 0 && v < D.length && (e.preventDefault(), n(D[v]), _(!1));
				break;
			case "Escape": _(!1);
		}
	};
	o(() => {
		if (v >= 0 && w.current) {
			let e = w.current.children[v];
			e && e.scrollIntoView({ block: "nearest" });
		}
	}, [v]);
	let A = (e) => {
		if (C.current && !C.current.contains(e.relatedTarget)) {
			let t = document.getElementById("autocomplete-portal");
			t && !t.contains(e.relatedTarget) ? _(!1) : t || _(!1);
		}
	};
	return /* @__PURE__ */ G("div", {
		className: `relative ${s}`,
		ref: C,
		onKeyDown: k,
		onBlur: A,
		children: [/* @__PURE__ */ W(_e, {
			label: e,
			placeholder: i,
			value: t,
			required: c,
			error: l,
			multiline: p,
			rows: m,
			onChange: (e) => {
				n(e.target.value), _(!0);
			},
			onFocus: () => {
				O(), _(!0);
			},
			onBlur: A,
			icon: a,
			autoComplete: "off"
		}), T && t.length >= f && D.length > 0 && x && K(/* @__PURE__ */ W("div", {
			id: "autocomplete-portal",
			className: `fixed bg-white border border-line rounded-dropdown shadow-sm z-[99999] overflow-hidden flex flex-col transition-all duration-150 ease-out transform ${x.isUpwards ? "origin-bottom" : "origin-top"} ${E ? "opacity-100 scale-100 translate-y-0" : `opacity-0 scale-95 ${x.isUpwards ? "translate-y-1" : "-translate-y-1"} pointer-events-none`}`,
			style: {
				top: x.isUpwards ? "auto" : `${x.top}px`,
				bottom: x.isUpwards ? `${window.innerHeight - x.top}px` : "auto",
				left: `${x.left}px`,
				width: `${x.width}px`
			},
			children: /* @__PURE__ */ W("div", {
				className: "max-h-[240px] overflow-y-auto custom-scrollbar flex-1",
				ref: w,
				children: D.map((e, r) => {
					let i = t === e;
					return /* @__PURE__ */ G("button", {
						type: "button",
						tabIndex: -1,
						className: `w-full text-left p-2 text-[length:var(--font-size-base)] flex items-center justify-between gap-2 transition-colors border-b border-line/70 last:border-b-0
                                        ${r === v ? "bg-dropdown-hover text-primary" : "text-ink hover:bg-surface-subtle"}
                                        ${i ? "font-semibold text-primary bg-primary-soft" : ""}
                                    `,
						onMouseDown: (t) => {
							t.preventDefault(), n(e), _(!1);
						},
						onMouseEnter: () => y(r),
						children: [/* @__PURE__ */ G("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ W(b, {
								size: 14,
								className: "text-ink-light shrink-0"
							}), /* @__PURE__ */ W("span", {
								className: "break-words leading-tight",
								children: e
							})]
						}), i && /* @__PURE__ */ W(g, {
							size: 14,
							className: "text-primary shrink-0"
						})]
					}, r);
				})
			})
		}), document.body)]
	});
}, ye = {
	success: "bg-success-soft text-success-text border-success-border",
	warning: "bg-warning-soft text-warning-text border-warning-soft-border",
	danger: "bg-danger-soft text-danger-text border-danger-border",
	info: "bg-primary-soft text-primary border-primary-border",
	default: "bg-surface-muted text-ink-secondary border-line",
	secondary: "bg-surface-muted text-ink-secondary border-line",
	error: "bg-danger-soft text-danger-text border-danger-border",
	primary: "bg-primary-soft text-primary border-primary-border",
	dark: "bg-surface-dark-soft text-ink border-line-dark"
}, be = {
	success: "bg-success-text",
	warning: "bg-warning-text",
	danger: "bg-danger",
	info: "bg-primary",
	default: "bg-secondary",
	secondary: "bg-secondary",
	error: "bg-danger",
	primary: "bg-primary",
	dark: "bg-surface-dark"
}, xe = {
	md: "px-2 text-[length:var(--font-size-2xs)] leading-[17px]",
	lg: "px-2.5 text-[length:var(--font-size-base)] leading-[22px]"
}, Se = {
	Active: "success",
	Inactive: "default",
	Draft: "default",
	Sent: "info",
	Accepted: "success",
	Approved: "success",
	Rejected: "error",
	Completed: "success",
	Closed: "default",
	Pending: "warning",
	"In Progress": "warning",
	Open: "info",
	Won: "success",
	Lost: "error",
	Hot: "danger",
	Warm: "warning",
	Cold: "info"
}, Ce = ({ children: e, variant: t, className: r = "", icon: i, options: a, onSelect: s, disabled: c = !1, dropdownWidth: l = "w-max min-w-[110px]", valueKey: f = "value", labelKey: p = "label", variantKey: m = "variant", getOptionLabel: h, getOptionValue: _, getOptionVariant: y, getOptionDisabled: b, statusMap: x, appearance: S = "soft", size: C = "md", pill: w = !1, dot: T = !1 }) => {
	let E = typeof e == "string" ? e : void 0, D = {
		...Se,
		...x
	}, O = t || typeof e == "string" && (D[e] || Se[e]) || "default", k = n.useMemo(() => a ? typeof a == "function" ? a(E) || [] : a : [], [a, E]), [A, ee] = d(!1), [j, M] = d(null), N = u(null), P = u(null), { mounted: F, active: te } = ge(A), I = !!(k && k.length > 0 && s && !c), L = (e) => {
		if (I) {
			if (e.stopPropagation(), !A && N.current) {
				let e = N.current.getBoundingClientRect(), t = (k?.length || 4) * 32 + 2, n = window.innerHeight - e.bottom < t && e.top > t, r = e.left, i = Math.max(8, Math.min(window.innerWidth - 180, r));
				M({
					top: n ? e.top - t - 4 : e.bottom + 4,
					left: i,
					showAbove: n
				});
			}
			ee(!A);
		}
	};
	o(() => {
		if (!A) return;
		let e = (e) => {
			let t = e.target;
			N.current && N.current.contains(t) || P.current && P.current.contains(t) || ee(!1);
		}, t = (e) => {
			P.current && P.current.contains(e.target) || ee(!1);
		};
		return document.addEventListener("mousedown", e), window.addEventListener("scroll", t, !0), window.addEventListener("resize", t), () => {
			document.removeEventListener("mousedown", e), window.removeEventListener("scroll", t, !0), window.removeEventListener("resize", t);
		};
	}, [A]);
	let R = O === "error" ? "danger" : O === "default" ? "secondary" : O, z = {
		soft: ye[O],
		solid: X[R],
		outline: Q[R]
	}[S], ne = `inline-flex items-center gap-1.5 ${xe[C]} ${w ? "rounded-full" : "rounded"} font-semibold border whitespace-nowrap select-none ${z} ${r}`, re = T && /* @__PURE__ */ W("span", { className: `w-1.5 h-1.5 rounded-full shrink-0 ${S === "solid" ? "bg-current" : $[R]}` });
	return !a || !s ? /* @__PURE__ */ G("span", {
		ref: N,
		className: ne,
		children: [
			re,
			i && /* @__PURE__ */ W(i, { size: 12 }),
			e
		]
	}) : /* @__PURE__ */ G("div", {
		className: "relative inline-flex items-center justify-center",
		children: [/* @__PURE__ */ G("button", {
			ref: N,
			type: "button",
			onClick: L,
			disabled: c,
			className: `${ne} transition-all ${c ? "cursor-default opacity-80" : "cursor-pointer hover:opacity-90"}`,
			children: [
				re,
				i && /* @__PURE__ */ W(i, { size: 12 }),
				/* @__PURE__ */ W("span", { children: e }),
				!c && /* @__PURE__ */ W(v, {
					size: 15,
					className: `opacity-70 transition-transform duration-150 ${A ? "rotate-180" : ""}`
				})
			]
		}), F && j && K(/* @__PURE__ */ W("div", {
			ref: P,
			className: `fixed z-[9999] bg-white border border-line rounded-dropdown shadow-sm ${l} flex flex-col overflow-hidden normal-case transition-all duration-150 ease-out transform ${j.showAbove ? "origin-bottom" : "origin-top"} ${te ? "opacity-100 scale-100 translate-y-0" : `opacity-0 scale-95 ${j.showAbove ? "translate-y-1" : "-translate-y-1"} pointer-events-none`}`,
			style: {
				top: `${j.top}px`,
				left: `${j.left}px`
			},
			onClick: (e) => e.stopPropagation(),
			onMouseDown: (e) => e.stopPropagation(),
			children: k.map((e, t) => {
				let n = "", r = "", i = "default", a = !1, o = e;
				if (typeof e == "string") n = e, r = e, i = D[e] || "default";
				else if (typeof e == "object" && e) {
					n = h ? h(e) : e[p] ?? e.label ?? e.name ?? e.title ?? String(e);
					let t = _ ? _(e) : e[f] ?? e.value ?? n;
					r = String(t), i = y ? y(e) : e[m] ?? e.variant ?? D[n] ?? D[r] ?? "default", a = b ? b(e) : !!e.disabled;
				}
				let c = E !== void 0 && r.toLowerCase() === E.toLowerCase();
				return /* @__PURE__ */ G("button", {
					type: "button",
					disabled: a,
					onClick: (e) => {
						e.stopPropagation(), ee(!1), c || s(r, o);
					},
					className: `w-full text-left p-2 text-[length:var(--font-size-sm)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors border-b border-line/70 last:border-b-0 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer ${c ? "font-semibold text-primary bg-primary-soft" : "text-ink hover:bg-dropdown-hover hover:text-primary"}`,
					children: [/* @__PURE__ */ G("span", {
						className: "flex items-center gap-2 whitespace-nowrap leading-tight",
						children: [/* @__PURE__ */ W("span", { className: `w-1.5 h-1.5 rounded-full shrink-0 ${be[i] || "bg-secondary"}` }), /* @__PURE__ */ W("span", { children: n })]
					}), c && /* @__PURE__ */ W(g, {
						size: 14,
						className: "text-primary shrink-0 ml-1"
					})]
				}, t);
			})
		}), document.body)]
	});
};
// src/hooks/useOverlayTransition.ts
function we(e, t, n) {
	let [r, a] = d(e), [s, l] = d("from"), f = u(t), p = u(s), m = u(!1), h = u(!1), g = u(void 0);
	o(() => {
		f.current = t;
	}, [t]);
	let _ = (e) => {
		p.current = e, l(e);
	}, v = () => {
		clearTimeout(g.current), g.current = void 0;
	};
	return c(() => {
		if (e) {
			m.current = !0, h.current = !1, v(), a(!0), _("from");
			let e = 0, t = requestAnimationFrame(() => {
				e = requestAnimationFrame(() => _("open"));
			});
			return () => {
				cancelAnimationFrame(t), cancelAnimationFrame(e);
			};
		}
		m.current && (m.current = !1, v(), h.current ? (h.current = !1, a(!1)) : (_("closing"), g.current = setTimeout(() => a(!1), n)));
	}, [e, n]), o(() => v, []), {
		shouldRender: r,
		phase: s,
		requestClose: i(() => {
			p.current !== "closing" && (_("closing"), v(), g.current = setTimeout(() => {
				h.current = !0, f.current();
			}, n));
		}, [n])
	};
}
// src/components/ui/BottomSheet.tsx
var Te = 0, Ee = 0, De = [], Oe = !1, ke = !1, Ae = () => {
	if (Ee > 0) {
		Ee--;
		return;
	}
	Te > 0 && Te--;
	let e = De[De.length - 1];
	e && e.onClose();
}, je = () => {
	!Oe && typeof window < "u" && (window.addEventListener("popstate", Ae), Oe = !0);
}, Me = () => {
	Ee++, Te > 0 && Te--, history.back(), setTimeout(() => {
		Ee > 0 && Ee--;
	}, 300);
}, Ne = () => {
	let e = De.length;
	if (e > Te) {
		let t = e - Te;
		for (let e = 0; e < t; e++) history.pushState({ bottomSheet: !0 }, ""), Te++;
	} else if (Te > e) {
		if (!history.state?.bottomSheet) {
			Te = e;
			return;
		}
		let t = Te - e;
		for (let e = 0; e < t; e++) Me();
	}
}, Pe = () => {
	ke || (ke = !0, Promise.resolve().then(() => {
		ke = !1, Ne();
	}));
}, Fe = 150, Ie = {
	from: "opacity-0",
	open: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-100",
	closing: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-0 pointer-events-none"
}, Le = {
	bottom: {
		from: "translate-y-full",
		open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-y-0",
		closing: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-y-full pointer-events-none"
	},
	top: {
		from: "-translate-y-full",
		open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-y-0",
		closing: "transition-transform duration-150 ease-out motion-reduce:transition-none -translate-y-full pointer-events-none"
	},
	left: {
		from: "-translate-x-full",
		open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-x-0",
		closing: "transition-transform duration-150 ease-out motion-reduce:transition-none -translate-x-full pointer-events-none"
	},
	right: {
		from: "translate-x-full",
		open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-x-0",
		closing: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-x-full pointer-events-none"
	}
}, Re = {
	bottom: "items-end justify-center",
	top: "items-start justify-center",
	left: "items-stretch justify-start",
	right: "items-stretch justify-end"
}, ze = "var(--radius-detail-modal)", Be = {
	borderTopLeftRadius: ze,
	borderTopRightRadius: ze
}, Ve = {
	bottom: Be,
	top: {
		borderBottomLeftRadius: ze,
		borderBottomRightRadius: ze
	},
	left: void 0,
	right: void 0
}, He = {
	bottom: "border-t border-x border-line",
	top: "border-b border-x border-line",
	left: "border-r border-line",
	right: "border-l border-line"
}, Ue = ({ isOpen: e, onClose: t, title: n, children: r, footer: i, maxHeight: a = "90vh", closeOnBackdropClick: s = !0, fullScreen: c = !1, placement: l = "bottom", fullWidth: d = !1 }) => {
	let f = u("");
	f.current ||= Math.random().toString(36).substring(2, 9);
	let p = u(t);
	o(() => {
		p.current = t;
	}, [t]);
	let { shouldRender: m, phase: h, requestClose: g } = we(e, t, Fe);
	if (o(() => {
		if (je(), e) {
			let e = f.current;
			De.findIndex((t) => t.id === e) === -1 && De.push({
				id: e,
				onClose: () => p.current()
			}), Pe();
			let t = (e) => {
				e.key === "Escape" && s && g();
			}, n = document.body.style.overflow;
			return document.body.style.overflow = "hidden", window.addEventListener("keydown", t), () => {
				document.body.style.overflow = n || "unset", window.removeEventListener("keydown", t);
				let r = De.findIndex((t) => t.id === e);
				r !== -1 && De.splice(r, 1), Pe();
			};
		}
	}, [e, s]), !m) return null;
	let _ = typeof document < "u" ? document.body : null;
	if (!_) return null;
	let v = l === "left" || l === "right", y = l === "bottom" && !c && n === void 0, b = l === "bottom" && !c && !d, x = v ? void 0 : c ? { height: "100%" } : { maxHeight: a }, S = c || d ? void 0 : Ve[l], C = c ? v ? "" : "border-x border-line" : He[l], w = v ? c ? "h-full w-full" : "h-full w-[85%] max-w-[360px]" : d ? "w-full" : "w-full md:max-w-[400px]";
	return K(/* @__PURE__ */ G("div", {
		className: `fixed inset-0 z-[3000] flex ${Re[l]} overflow-hidden ${h === "closing" ? "pointer-events-none" : "pointer-events-auto"}`,
		children: [/* @__PURE__ */ W("div", {
			className: `absolute inset-0 bg-surface-dark/50 pointer-events-auto ${Ie[h]}`,
			onClick: s ? g : void 0
		}), /* @__PURE__ */ G("div", {
			role: "dialog",
			"aria-modal": "true",
			style: {
				...x,
				...S
			},
			className: `relative ${w} bg-white ${C} shadow-sm flex flex-col pointer-events-auto ${Le[l][h]}`,
			children: [
				y && /* @__PURE__ */ W("div", {
					className: "flex justify-center pt-3 pb-1 shrink-0",
					children: /* @__PURE__ */ W("div", { className: "w-10 h-1 rounded-full bg-line" })
				}),
				n !== void 0 && /* @__PURE__ */ G("div", {
					className: "h-[var(--detail-modal-header-height)] pl-4 pr-2 border-b border-line flex items-center justify-between bg-surface-muted shrink-0",
					style: b ? Be : void 0,
					children: [/* @__PURE__ */ W("h2", {
						className: "text-[length:var(--font-size-md)] font-semibold text-ink-heading",
						children: n
					}), /* @__PURE__ */ W("button", {
						onClick: g,
						className: "p-1 text-ink-muted hover:bg-surface-tint hover:text-ink rounded cursor-pointer transition-colors",
						children: /* @__PURE__ */ W(oe, { size: 18 })
					})]
				}),
				/* @__PURE__ */ W("div", {
					className: "flex-1 overflow-y-auto overscroll-contain px-3 py-3",
					children: r
				}),
				i && /* @__PURE__ */ W("div", {
					className: "px-3 py-3 border-t border-line bg-surface-subtle flex items-center justify-end gap-3 shrink-0",
					children: i
				})
			]
		})]
	}), _);
}, We = {
	sm: "text-[length:var(--font-size-xs)]",
	md: "text-[length:var(--font-size-base)]",
	lg: "text-[length:var(--font-size-lg)]"
}, Ge = ({ items: e, separator: t = "chevron", appearance: n = "plain", showHome: r = !1, maxItems: i, size: a = "md", className: o = "" }) => {
	let [s, c] = d(!1), l = i && !s && e.length > i ? [
		e[0],
		"...",
		...e.slice(e.length - (i - 1))
	] : e, u = t === "chevron" ? /* @__PURE__ */ W(b, {
		size: 14,
		className: "shrink-0 text-ink-light"
	}) : /* @__PURE__ */ W("span", {
		className: "shrink-0 text-ink-light",
		children: {
			slash: "/",
			dot: "•",
			arrow: "→",
			dash: "-"
		}[t]
	}), f = n === "arrows";
	return /* @__PURE__ */ W("nav", {
		"aria-label": "Breadcrumb",
		className: o,
		children: /* @__PURE__ */ W("ol", {
			className: Y("flex flex-wrap items-center", f ? "gap-0" : "gap-1.5", We[a], n === "soft" && "w-fit rounded bg-surface-muted px-3 py-1.5", n === "bordered" && "w-fit rounded border border-line bg-white px-3 py-1.5"),
			children: l.map((e, t) => {
				let i = t === l.length - 1;
				if (e === "...") return /* @__PURE__ */ G("li", {
					className: "flex items-center gap-1.5",
					children: [/* @__PURE__ */ W("button", {
						type: "button",
						title: "Show all",
						onClick: () => c(!0),
						className: "cursor-pointer rounded px-1 text-ink-muted hover:bg-surface-muted",
						children: "..."
					}), u]
				}, "more");
				let a = t === 0 && r ? ee : e.icon;
				return /* @__PURE__ */ G("li", {
					className: "flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ G("button", {
							type: "button",
							disabled: i,
							onClick: e.onClick,
							"aria-current": i ? "page" : void 0,
							className: Y("flex items-center gap-1 whitespace-nowrap transition-colors", i ? "cursor-default font-semibold text-ink" : "cursor-pointer text-primary hover:underline", n === "pills" && "rounded-full px-2.5 py-0.5 hover:no-underline", n === "pills" && (i ? "bg-primary text-white" : "bg-primary-soft hover:bg-primary-soft-hover"), f && "h-7 px-4 hover:no-underline [clip-path:polygon(0_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,0_100%,10px_50%)] first:[clip-path:polygon(0_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,0_100%)]", f && (i ? "bg-primary text-white" : "bg-primary-soft hover:bg-primary-soft-hover")),
							children: [a && /* @__PURE__ */ W(a, {
								size: 14,
								className: "shrink-0"
							}), !(t === 0 && r && !e.label) && e.label]
						}),
						!i && !f && u,
						!i && f && /* @__PURE__ */ W("span", { className: "-ml-1.5" })
					]
				}, e.label);
			})
		})
	});
}, Ke = ({ checked: e, onChange: t, label: r, description: i, color: a = "primary", boxSize: o = "md", round: s = !1, indeterminate: c = !1, className: l = "", ...u }) => {
	let d = e || c, f = {
		sm: "w-3.5 h-3.5",
		md: "w-4 h-4",
		lg: "w-5 h-5"
	}, p = {
		sm: 10,
		md: 12,
		lg: 15
	}, m = c ? te : g, h = n.useRef(null);
	return n.useEffect(() => {
		h.current && (h.current.indeterminate = c);
	}, [c]), /* @__PURE__ */ G("label", {
		className: `flex items-center gap-2 select-none group ${u.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${l}`,
		children: [/* @__PURE__ */ G("div", {
			className: "relative flex items-center justify-center",
			children: [/* @__PURE__ */ W("input", {
				ref: h,
				type: "checkbox",
				className: "sr-only",
				checked: e,
				onChange: (e) => t(e.target.checked),
				...u
			}), /* @__PURE__ */ W("div", {
				className: `${f[o]} ${s ? "rounded-full" : "rounded-checkbox"} border transition-all duration-150 flex items-center justify-center ${d ? `${X[a]} shadow-sm` : "bg-white border-line-input group-hover:border-primary"}`,
				children: d && /* @__PURE__ */ W(m, {
					size: p[o],
					strokeWidth: 4
				})
			})]
		}), r && /* @__PURE__ */ G("span", {
			className: "flex flex-col",
			children: [/* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-base)] text-ink",
				children: r
			}), i && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-ink-muted",
				children: i
			})]
		})]
	});
}, qe = async (e, t) => {
	let n = new URL(e, window.location.origin);
	Object.entries(t).forEach(([e, t]) => {
		t != null && n.searchParams.set(e, String(t));
	});
	let r = await fetch(n);
	if (!r.ok) throw Error(`Request failed: ${r.status}`);
	return { data: await r.json() };
}, Je = (e) => {
	qe = e;
}, Ye = { get: (e, t) => qe(e, t.params) }, Xe = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, Ze = () => Xe(/* @__PURE__ */ new Date()), Qe = (e) => {
	let t = /* @__PURE__ */ new Date();
	return t.setDate(t.getDate() - e), Xe(t);
}, $e = () => vt(/* @__PURE__ */ new Date()), et = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-01`, tt = (e = /* @__PURE__ */ new Date()) => Xe(new Date(e.getFullYear(), e.getMonth() + 1, 0)), nt = (e) => e ? /^\d{8}$/.test(e) ? `${e.slice(0, 4)}-${e.slice(4, 6)}-${e.slice(6, 8)}` : /^\d{4}-\d{2}-\d{2}/.test(e) ? e.slice(0, 10) : e : "", rt = (e) => e ? e.length === 4 && !e.includes(":") ? `${e.slice(0, 2)}:${e.slice(2, 4)}` : e.slice(0, 5) : "", it = (e) => e ? e.replace(/-/g, "").slice(0, 8) : "", at = (e) => e ? e.replace(/:/g, "").slice(0, 4) : "", ot = (e) => !e || e.length !== 8 ? e || "—" : `${e.slice(6, 8)}/${e.slice(4, 6)}/${e.slice(0, 4)}`, st = (e) => {
	if (!e || e.length < 12) return e || "—";
	let t = e.slice(0, 4), n = e.slice(4, 6), r = e.slice(6, 8), i = parseInt(e.slice(8, 10), 10), a = e.slice(10, 12);
	if (isNaN(i)) return e || "—";
	let o = i >= 12 ? "PM" : "AM", s = i % 12 || 12;
	return `${r}/${n}/${t} ${String(s).padStart(2, "0")}:${a} ${o}`;
}, ct = (e) => {
	if (!e || e.length !== 4) return "";
	let t = parseInt(e.slice(0, 2), 10), n = e.slice(2, 4);
	if (isNaN(t)) return "";
	let r = t >= 12 ? "PM" : "AM";
	return t = t % 12 || 12, `${String(t).padStart(2, "0")}:${n} ${r}`;
}, lt = ct, ut = (e, t) => {
	if (!e || !t) return !1;
	let n = typeof e == "string" ? new Date(e) : e, r = typeof t == "string" ? new Date(t) : t;
	return isNaN(n.getTime()) || isNaN(r.getTime()) ? !1 : n.getFullYear() === r.getFullYear() && n.getMonth() === r.getMonth() && n.getDate() === r.getDate();
}, dt = (e) => ut(e, /* @__PURE__ */ new Date()), ft = (e) => {
	if (!e) return "";
	let t;
	if (typeof e == "string") {
		if (/^\d{14}$/.test(e)) {
			let n = parseInt(e.substring(0, 4)), r = parseInt(e.substring(4, 6)) - 1, i = parseInt(e.substring(6, 8)), a = parseInt(e.substring(8, 10)), o = parseInt(e.substring(10, 12)), s = parseInt(e.substring(12, 14));
			t = new Date(n, r, i, a, o, s);
		} else if (/^\d{4}-\d{2}-\d{2}$/.test(e)) {
			let [t, n, r] = e.split("-").map(Number);
			return `${String(r).padStart(2, "0")}/${String(n).padStart(2, "0")}/${t}`;
		} else t = new Date(e);
	} else t = e;
	if (isNaN(t.getTime())) return String(e);
	let n = String(t.getDate()).padStart(2, "0"), r = String(t.getMonth() + 1).padStart(2, "0"), i = t.getFullYear(), a = t.getHours(), o = String(t.getMinutes()).padStart(2, "0"), s = a >= 12 ? "PM" : "AM";
	return a %= 12, a ||= 12, `${n}/${r}/${i} ${String(a).padStart(2, "0")}:${o} ${s}`;
}, pt = ft, mt = (e, t = "/") => {
	if (!e) return "";
	if (typeof e == "string" && /^\d{4}-\d{2}-\d{2}$/.test(e)) {
		let [n, r, i] = e.split("-").map(Number);
		return `${String(i).padStart(2, "0")}${t}${String(r).padStart(2, "0")}${t}${n}`;
	}
	if (typeof e == "string" && /^\d{8}$/.test(e)) {
		let n = e.substring(0, 4), r = e.substring(4, 6);
		return `${e.substring(6, 8)}${t}${r}${t}${n}`;
	}
	let n = new Date(e);
	return isNaN(n.getTime()) ? String(e) : `${String(n.getDate()).padStart(2, "0")}${t}${String(n.getMonth() + 1).padStart(2, "0")}${t}${n.getFullYear()}`;
}, ht = (e) => {
	if (!e) return "";
	if (typeof e == "string" && /^\d{4}-\d{2}-\d{2}/.test(e)) {
		let [t, n, r] = e.split("T")[0].split("-").map(Number);
		return `${String(r).padStart(2, "0")}-${String(n).padStart(2, "0")}-${t}`;
	}
	let t = new Date(e);
	return isNaN(t.getTime()) ? String(e) : `${String(t.getDate()).padStart(2, "0")}-${String(t.getMonth() + 1).padStart(2, "0")}-${t.getFullYear()}`;
}, gt = (e) => {
	if (!e) return "";
	let t, n = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	];
	if (typeof e == "string") {
		if (/^\d{4}-\d{2}-\d{2}/.test(e)) {
			let n = e.split("T")[0].split("-"), r = parseInt(n[0]), i = parseInt(n[1]) - 1, a = parseInt(n[2]);
			t = new Date(r, i, a);
		} else t = new Date(e);
	} else t = e;
	return isNaN(t.getTime()) ? String(e) : `${String(t.getDate()).padStart(2, "0")} ${n[t.getMonth()]}, ${t.getFullYear()}`;
}, _t = (e) => {
	if (!e) return "";
	let t = e.split(":");
	if (t.length < 2) return e;
	let n = parseInt(t[0]), r = t[1];
	if (isNaN(n)) return e;
	let i = n >= 12 ? "PM" : "AM";
	return n = n % 12 || 12, `${String(n).padStart(2, "0")}:${r} ${i}`;
}, vt = (e) => `${e.getFullYear()}${String(e.getMonth() + 1).padStart(2, "0")}${String(e.getDate()).padStart(2, "0")}`, yt = () => {
	let e = /* @__PURE__ */ new Date();
	return `${String(e.getHours()).padStart(2, "0")}:${String(e.getMinutes()).padStart(2, "0")}`;
}, bt = (e = /* @__PURE__ */ new Date()) => `${String(e.getHours()).padStart(2, "0")}:${String(e.getMinutes()).padStart(2, "0")}`, xt = (e, t) => {
	if (!e) return "--";
	let n = e.length === 8 ? `${e.slice(0, 4)}-${e.slice(4, 6)}-${e.slice(6, 8)}` : e, r = t && t.length === 4 ? `${t.slice(0, 2)}:${t.slice(2, 4)}` : t || "";
	if (!r) return mt(n);
	let i = /* @__PURE__ */ new Date(`${n}T${r}`);
	if (isNaN(i.getTime())) return mt(n);
	let a = String(i.getDate()).padStart(2, "0"), o = String(i.getMonth() + 1).padStart(2, "0"), s = i.getFullYear(), c = i.getHours(), l = String(i.getMinutes()).padStart(2, "0"), u = c >= 12 ? "PM" : "AM";
	return `${a}/${o}/${s} ${String(c % 12 || 12).padStart(2, "0")}:${l} ${u}`;
}, St = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}${String(e.getMonth() + 1).padStart(2, "0")}${String(e.getDate()).padStart(2, "0")}${String(e.getHours()).padStart(2, "0")}${String(e.getMinutes()).padStart(2, "0")}${String(e.getSeconds()).padStart(2, "0")}`, Ct = n.forwardRef(({ options: e, value: t, onChange: r, label: i, className: a = "", placeholder: s, searchable: c = !0, isMulti: l = !1, multiLine: f = !1, icon: p, required: m, disabled: h = !1, error: _, showOptionIcon: y = !0, size: x = "md", clearable: S = !1, minSearchLength: C = 0, searchAfterChars: w = 0, loadMore: T = !1, limit: E = 20, asyncUrl: D, valueKey: O, labelKey: k, descriptionKey: A }, ee) => {
	let [j, M] = d(!1), [N, P] = d(""), [F, te] = d(-1), [I, L] = d(null), R = u(null), z = u(null), re = u(null), ie = u(null), { mounted: B, active: ae } = ge(j);
	n.useImperativeHandle(ee, () => ({
		focus: () => ie.current?.focus(),
		...R.current
	}));
	let V = () => {
		if (R.current) {
			let e = R.current.getBoundingClientRect(), t = window.innerHeight - e.bottom < 310 && e.top > 310;
			L({
				top: t ? e.top + 23 : e.bottom + 0,
				left: e.left,
				width: e.width,
				isUpwards: t
			});
		}
	};
	o(() => {
		let e = (e) => {
			if (R.current && !R.current.contains(e.target)) {
				let t = document.getElementById("select-dropdown-portal");
				t && !t.contains(e.target) && M(!1);
			}
		};
		return j && (V(), window.addEventListener("scroll", V, !0), window.addEventListener("resize", V), document.addEventListener("mousedown", e)), () => {
			window.removeEventListener("scroll", V, !0), window.removeEventListener("resize", V), document.removeEventListener("mousedown", e);
		};
	}, [j]), o(() => {
		j && (P(""), te(-1), c && z.current && z.current.focus());
	}, [j, c]);
	let se = (e) => e == null ? "" : typeof e == "string" || typeof e == "number" ? e : O && e[O] !== void 0 ? e[O] : e.value === void 0 ? e.id === void 0 ? null : e.id : e.value, H = (e) => {
		if (e == null) return "";
		if (typeof e == "string" || typeof e == "number") return String(e);
		if (k && e[k] !== void 0) return String(e[k]);
		let t = e.label === void 0 ? e.partyName === void 0 ? e.quotCd === void 0 ? e.ordCd === void 0 ? e.step1CustName !== void 0 && e.step1CustName ? e.step1CustName : e.leadBusiness === void 0 ? e.lmdBusiness === void 0 ? e.empName === void 0 ? e.prdName === void 0 ? e.mmName === void 0 ? e.pmName === void 0 ? e.mName === void 0 ? e.label : e.mName : e.pmName : e.mmName : e.prdName : e.empName : e.lmdBusiness : e.leadBusiness : e.ordCustName ? `${e.ordCd} — ${e.ordCustName}` : e.ordCd : e.quotCustName ? `${e.quotCd} — ${e.quotCustName}` : e.quotCd : e.partyName : e.label;
		return t ? String(t) : "";
	}, ce = (e) => {
		if (e != null && typeof e != "string" && typeof e != "number") {
			if (typeof A == "function") return A(e);
			if (typeof A == "string" && e[A] !== void 0) return e[A];
			if (e.description !== void 0) return e.description;
			if (e.partyCity !== void 0 || e.partyState !== void 0) return [e.partyCity, e.partyState].filter(Boolean).join(", ");
			if (e.callStatus !== void 0 || e.callLeadManagerId !== void 0 || e.callType !== void 0) {
				let t = [e.step1CustCity || e.leadCity, e.leadState].filter(Boolean).join(", ");
				return t && e.callStatus ? `${t} · ${e.callStatus}` : t || e.callStatus || void 0;
			}
			if (e.lmdCity !== void 0 || e.lmdState !== void 0) return [e.lmdCity, e.lmdState].filter(Boolean).join(", ");
			if (e.quotCd !== void 0) {
				let t = [
					[e.quotCustCity, e.quotCustState].filter(Boolean).join(", "),
					e.quotDate ? ot(e.quotDate) : void 0,
					e.quotStatus
				].filter(Boolean);
				if (t.length > 0) return t.join(" · ");
				if (e.quotCustName) return e.quotCustName;
			}
			if (e.ordCd !== void 0) {
				let t = [
					[e.ordCustCity, e.ordCustState].filter(Boolean).join(", "),
					e.ordDate ? ot(e.ordDate) : void 0,
					e.ordDispStatus
				].filter(Boolean);
				if (t.length > 0) return t.join(" · ");
				if (e.ordCustName) return e.ordCustName;
			}
			if (e.prdDescription !== void 0) return e.prdDescription;
		}
	}, [q, le] = d([]), [J, Y] = d(!1), [ue, de] = d(""), [X, Z] = d({}), [Q, fe] = d(!1), $ = async (e) => {
		if (D) try {
			let t = await Ye.get(D, { params: {
				search: e,
				limit: T ? E + 1 : E
			} }), n = Array.isArray(t.data) ? t.data : [];
			le(T ? n.slice(0, E) : n), fe(T && n.length > E);
		} catch (e) {
			console.error("Failed to fetch async options", e);
		}
	};
	o(() => {
		if (D && t != null && t !== "" && !l) {
			if (O && k && O === k) {
				de(String(t));
				return;
			}
			let n = (q.length > 0 ? q : e || []).find((e) => String(se(e)) === String(t));
			if (n) {
				de(H(n));
				return;
			}
			Y(!0), Ye.get(D, { params: { id: t } }).then((e) => {
				let n = (Array.isArray(e.data) ? e.data : []).find((e) => String(se(e)) === String(t));
				de(n ? H(n) : String(t));
			}).catch((e) => {
				console.error("Failed to fetch initial select label", e), de(String(t));
			}).finally(() => {
				Y(!1);
			});
		} else de("");
	}, [
		t,
		D,
		l
	]), o(() => {
		if (D && l && Array.isArray(t) && t.length > 0) {
			let n = q.length > 0 ? q : e || [], r = t.filter((e) => !n.find((t) => String(se(t)) === String(e)) && !X[String(e)]);
			r.length > 0 && (Y(!0), Ye.get(D, { params: { id: r.join(",") } }).then((e) => {
				let t = Array.isArray(e.data) ? e.data : [], n = { ...X };
				t.forEach((e) => {
					n[String(se(e))] = H(e);
				}), Z(n);
			}).catch((e) => {
				console.error("Failed to fetch initial select labels", e);
			}).finally(() => {
				Y(!1);
			}));
		}
	}, [
		t,
		D,
		l
	]);
	let pe = w > 0 && N.length < w ? "" : N;
	o(() => {
		if (!j || !D) return;
		if (C > 0 && pe.length < C) {
			le([]);
			return;
		}
		if (pe === "") {
			$("");
			return;
		}
		let e = setTimeout(() => {
			$(pe);
		}, 300);
		return () => clearTimeout(e);
	}, [
		j,
		pe,
		D,
		C
	]);
	let me = D ? q : e || [], he = D ? me : me.filter((e) => H(e).toLowerCase().includes(N.toLowerCase())), _e = E && !D ? he.slice(0, E) : he, ve = D ? he.length >= (E || 0) : he.length > (E || 0);
	o(() => {
		te(-1);
	}, [N]);
	let ye = (e, n) => {
		if (l) {
			let i = Array.isArray(t) ? t : [], a = i.some((t) => String(t) === String(e)) ? i.filter((t) => String(t) !== String(e)) : [...i, e];
			n !== void 0 && Z((t) => ({
				...t,
				[String(e)]: H(n)
			})), r(a);
		} else r(e, n), M(!1);
	}, be = () => {
		h || (j || V(), M(!j));
	}, xe = (e) => {
		h || (e.preventDefault(), be(), j || setTimeout(() => {
			c && z.current && z.current.focus();
		}, 50));
	}, Se = () => {
		!h && !j && (V(), M(!0));
	}, Ce = (e) => {
		if (R.current && !R.current.contains(e.relatedTarget)) {
			let t = document.getElementById("select-dropdown-portal");
			t && !t.contains(e.relatedTarget) ? M(!1) : t || M(!1);
		}
	}, we = (e) => {
		if (!h) {
			if (!j) (e.key === "Enter" || e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), M(!0));
			else switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), te((e) => e < _e.length - 1 ? e + 1 : e);
					break;
				case "ArrowUp":
					e.preventDefault(), te((e) => e > 0 ? e - 1 : e);
					break;
				case "Enter":
					if (F >= 0 && F < _e.length) {
						e.preventDefault();
						let t = _e[F];
						ye(se(t), t);
					} else M(!1);
					break;
				case "Escape":
					e.preventDefault(), e.stopPropagation(), M(!1);
					break;
				case "Tab": M(!1);
			}
		}
	};
	o(() => {
		if (F >= 0 && re.current) {
			let e = re.current.children[F];
			e && e.scrollIntoView({ block: "nearest" });
		}
	}, [F]);
	let Te = (e) => l ? Array.isArray(t) && t.some((t) => String(t) === String(e)) : String(t) === String(e);
	return /* @__PURE__ */ G("div", {
		className: `relative ${a}`,
		ref: R,
		onKeyDown: we,
		onBlur: Ce,
		children: [
			i && /* @__PURE__ */ G("label", {
				className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
				children: [
					i,
					" ",
					m && /* @__PURE__ */ W("span", {
						className: "text-danger",
						children: "*"
					})
				]
			}),
			/* @__PURE__ */ G("div", {
				className: "relative w-full flex items-center",
				children: [p && /* @__PURE__ */ W("div", {
					className: `absolute ${x === "sm" ? "left-[5px]" : x === "lg" ? "left-3" : "left-[7px]"} ${f ? "top-[7px]" : "top-1/2 -translate-y-1/2"} text-ink-light pointer-events-none flex items-center`,
					children: /* @__PURE__ */ W(p, {
						size: x === "sm" ? 14 : x === "lg" ? 18 : 16,
						strokeWidth: 2,
						className: "mr-[2px]"
					})
				}), /* @__PURE__ */ G("button", {
					ref: ie,
					type: "button",
					onMouseDown: xe,
					onFocus: Se,
					disabled: h,
					className: `w-full border rounded flex ${f ? "items-start" : "items-center"} justify-between transition-all focus:outline-none cursor-pointer
                        ${x === "sm" ? "min-h-[24px] py-0 text-[length:var(--font-size-sm)]" : x === "lg" ? "min-h-[42px] py-2 text-[length:var(--font-size-lg)]" : "min-h-[30px] py-0.5 text-[length:var(--font-size-base)]"}
                        ${p ? x === "sm" ? "pl-[27px] pr-[4px]" : x === "lg" ? "pl-10 pr-3" : "pl-[31px] pr-[6px]" : x === "sm" ? "pl-2 pr-[4px]" : x === "lg" ? "pl-4 pr-3" : "pl-3 pr-[6px]"}
                        ${h ? "bg-surface-muted border-line-input text-ink-light cursor-not-allowed" : _ ? "bg-white border-danger text-ink focus:ring-danger/20" : "bg-white border-line-input text-ink hover:border-line-input-hover focus:ring-2 focus:ring-primary/15 focus:border-primary"}`,
					children: [/* @__PURE__ */ W("div", {
						className: "flex-1 text-left overflow-hidden",
						children: (() => {
							if (l && Array.isArray(t) && t.length > 0) return /* @__PURE__ */ W("div", {
								className: `flex ${f ? "flex-wrap" : "flex-nowrap overflow-hidden"} gap-1`,
								children: t.map((e) => {
									let t = me.find((t) => String(se(t)) === String(e)), n = t ? H(t) : X[String(e)] || e;
									return /* @__PURE__ */ G("span", {
										className: "flex shrink-0 items-center bg-primary-soft text-primary px-1.5 py-0.5 rounded text-[length:var(--font-size-xs)] font-medium border border-primary/20",
										children: [n, /* @__PURE__ */ W("span", {
											role: "button",
											onClick: (t) => {
												t.stopPropagation(), ye(e);
											},
											className: "ml-1 hover:bg-primary/20 rounded cursor-pointer inline-flex items-center",
											tabIndex: -1,
											children: /* @__PURE__ */ W(oe, {
												className: "w-3 h-3",
												size: 12
											})
										})]
									}, e);
								})
							});
							let e = me.find((e) => {
								let n = se(e);
								return n == null || t == null ? n === t : String(n) === String(t);
							});
							return e ? /* @__PURE__ */ W("div", {
								className: f ? "" : "truncate",
								children: H(e)
							}) : J ? /* @__PURE__ */ W("span", {
								className: "text-ink-light block truncate",
								children: "Loading..."
							}) : ue ? /* @__PURE__ */ W("div", {
								className: f ? "" : "truncate",
								children: ue
							}) : /* @__PURE__ */ W("span", {
								className: "text-ink-light block truncate",
								children: s || "Select option"
							});
						})()
					}), /* @__PURE__ */ G("div", {
						className: "flex items-center gap-1 shrink-0 ml-1.5",
						children: [S && t && !l && !h && /* @__PURE__ */ W("span", {
							role: "button",
							tabIndex: -1,
							onClick: (e) => {
								e.stopPropagation(), r("");
							},
							className: "p-1 rounded text-ink-light hover:bg-surface-page hover:text-ink transition-colors cursor-pointer inline-flex items-center",
							title: "Clear selection",
							children: /* @__PURE__ */ W(oe, { size: 14 })
						}), /* @__PURE__ */ W(v, {
							className: `shrink-0 ${f ? "mt-[2px]" : ""} text-ink-muted transition-transform duration-150 ${j ? "rotate-180" : ""}`,
							size: x === "sm" ? 14 : 16
						})]
					})]
				})]
			}),
			_ && /* @__PURE__ */ W("p", {
				className: "mt-1 text-[length:var(--font-size-sm)] text-danger animate-message-in",
				children: _
			}),
			B && I && K(/* @__PURE__ */ G("div", {
				id: "select-dropdown-portal",
				className: `fixed bg-white border border-line rounded-dropdown shadow-sm z-[99999] overflow-hidden transition-all duration-150 ease-out transform ${I.isUpwards ? "flex flex-col-reverse origin-bottom" : "flex flex-col origin-top"} ${ae ? "opacity-100 scale-100 translate-y-0" : `opacity-0 scale-95 ${I.isUpwards ? "translate-y-1" : "-translate-y-1"} pointer-events-none`}`,
				style: {
					top: I.isUpwards ? "auto" : `${I.top}px`,
					bottom: I.isUpwards ? `${window.innerHeight - I.top}px` : "auto",
					left: `${I.left}px`,
					width: `${I.width}px`
				},
				onBlur: Ce,
				onMouseDown: (e) => e.stopPropagation(),
				children: [c && /* @__PURE__ */ W("div", {
					className: `${x === "sm" ? "p-1" : "p-1.5"} bg-surface-subtle ${I.isUpwards ? "border-t" : "border-b"} border-line`,
					children: /* @__PURE__ */ G("div", {
						className: "relative",
						children: [/* @__PURE__ */ W(ne, {
							className: `absolute ${x === "sm" ? "left-1.5" : "left-2"} top-1/2 -translate-y-1/2 text-ink-light`,
							size: x === "sm" ? 12 : 14
						}), /* @__PURE__ */ W("input", {
							ref: z,
							type: "text",
							className: `w-full bg-white border border-line-input rounded ${x === "sm" ? "h-6 pl-6 pr-1.5 text-[length:var(--font-size-sm)]" : "h-[30px] pl-8 pr-2 text-[length:var(--font-size-base)]"} focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus`,
							placeholder: "Search options...",
							value: N,
							onChange: (e) => P(e.target.value),
							onMouseDown: (e) => e.stopPropagation(),
							onKeyDown: (e) => {
								e.key === "Tab" && (M(!1), ie.current?.focus());
							}
						})]
					})
				}), /* @__PURE__ */ W("div", {
					className: "max-h-[240px] overflow-y-auto custom-scrollbar flex-1",
					ref: re,
					children: C > 0 && N.length < C ? /* @__PURE__ */ G("div", {
						className: `${x === "sm" ? "px-2 py-1.5 text-[length:var(--font-size-sm)]" : "px-3 py-2 text-[length:var(--font-size-base)]"} text-center text-ink-muted`,
						children: [
							"Type atleast ",
							C,
							" characters to search..."
						]
					}) : _e.length > 0 ? /* @__PURE__ */ G(U, { children: [_e.map((e, t) => {
						let n = se(e), r = H(e), i = Te(n), a = t === F, o = typeof e == "object" ? e.icon : null;
						return /* @__PURE__ */ G("button", {
							type: "button",
							tabIndex: -1,
							className: `w-full text-left ${x === "sm" ? "px-2 py-1.5 text-[length:var(--font-size-sm)] gap-1.5" : "p-2 text-[length:var(--font-size-base)] gap-2"} flex items-center justify-between font-medium transition-colors border-b border-line/70 last:border-b-0
                                                ${a ? "bg-dropdown-hover text-primary" : "text-ink hover:bg-surface-subtle"}
                                                ${i ? "text-primary bg-primary-soft" : ""}
                                            `,
							onClick: (t) => {
								t.stopPropagation(), ye(n, e);
							},
							onMouseEnter: () => te(t),
							children: [/* @__PURE__ */ G("div", {
								className: `flex items-center ${x === "sm" ? "gap-1.5" : "gap-2"} min-w-0`,
								children: [y && (o ? /* @__PURE__ */ W(o, {
									size: x === "sm" ? 12 : 14,
									className: "text-ink-muted shrink-0"
								}) : /* @__PURE__ */ W(b, {
									size: x === "sm" ? 12 : 14,
									className: "text-ink-light shrink-0"
								})), /* @__PURE__ */ G("div", {
									className: "flex flex-col min-w-0",
									children: [/* @__PURE__ */ W("span", {
										className: "break-words leading-tight",
										children: r
									}), ce(e) && /* @__PURE__ */ W("span", {
										className: `${x === "sm" ? "text-[length:var(--font-size-xs)]" : "text-[length:var(--font-size-sm)]"} text-ink-muted font-normal truncate opacity-80 leading-tight mt-0.5`,
										children: ce(e)
									})]
								})]
							}), i && /* @__PURE__ */ W(g, {
								size: x === "sm" ? 12 : 14,
								className: "text-primary shrink-0"
							})]
						}, t);
					}), T && D ? Q && /* @__PURE__ */ W("div", {
						className: `${x === "sm" ? "px-2 py-0.5 text-[length:var(--font-size-2xs)]" : "px-3 py-1 text-[length:var(--font-size-xs)]"} text-center text-black bg-surface-subtle border-t border-line font-medium sticky bottom-0`,
						children: "Search for more"
					}) : ve && /* @__PURE__ */ W("div", {
						className: `${x === "sm" ? "px-2 py-0.5 text-[length:var(--font-size-2xs)]" : "px-3 py-1 text-[length:var(--font-size-xs)]"} text-center text-ink-muted bg-surface-subtle border-t border-line font-medium sticky bottom-0`,
						children: "Search for more options..."
					})] }) : /* @__PURE__ */ W("div", {
						className: `${x === "sm" ? "px-1 py-1.5 text-[length:var(--font-size-sm)]" : "px-1 py-2 text-[length:var(--font-size-base)]"} text-center text-ink-muted`,
						children: "No results found"
					})
				})]
			}), document.body)
		]
	});
}), wt = {
	sm: "h-6 min-w-6 text-[length:var(--font-size-xs)]",
	md: "h-[30px] min-w-[30px] text-[length:var(--font-size-sm)]",
	lg: "h-10 min-w-10 text-[length:var(--font-size-md)]"
}, Tt = {
	sm: 12,
	md: 14,
	lg: 16
}, Et = (e, t, n) => {
	let r = [], i = Math.max(2, e - n), a = Math.min(t - 1, e + n);
	r.push(1), i > 2 && r.push("...");
	for (let e = i; e <= a; e++) r.push(e);
	return a < t - 1 && r.push("..."), t > 1 && r.push(t), r;
}, Dt = ({ page: e, totalPages: t, onChange: n, appearance: r = "joined", size: i = "md", color: a = "primary", pill: o = !1, showFirstLast: s = !1, showLabels: c = !1, siblings: l = 1, className: u = "" }) => {
	let d = r === "joined", f = (e) => n(Math.min(t, Math.max(1, e))), p = (e = !1) => Y("flex cursor-pointer items-center justify-center gap-1 px-2 font-medium tabular-nums transition-colors disabled:cursor-not-allowed disabled:opacity-40", wt[i], d ? "-ml-px border first:ml-0" : o ? "rounded-full" : "rounded", d && (o ? "first:rounded-l-full last:rounded-r-full" : "first:rounded-l last:rounded-r"), r === "separated" && "border", e ? Y(X[a], "relative z-10 font-semibold") : Y("text-ink", r === "soft" ? "bg-surface-muted hover:bg-surface-tint" : "bg-white hover:bg-surface-subtle", (d || r === "separated") && "border-line", r === "minimal" && "bg-transparent")), m = (e, t, n, r) => /* @__PURE__ */ W("button", {
		type: "button",
		title: e,
		disabled: n,
		onClick: () => f(t),
		className: p(),
		children: r
	}), h = Tt[i], g = m("Previous", e - 1, e <= 1, /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W(y, { size: h }), c && "Prev"] })), _ = m("Next", e + 1, e >= t, /* @__PURE__ */ G(U, { children: [c && "Next", /* @__PURE__ */ W(b, { size: h })] })), v = s && m("First", 1, e <= 1, /* @__PURE__ */ W(S, { size: h })), x = s && m("Last", t, e >= t, /* @__PURE__ */ W(C, { size: h }));
	return r === "simple" ? /* @__PURE__ */ G("div", {
		className: Y("flex items-center gap-2", u),
		children: [
			v,
			g,
			/* @__PURE__ */ G("span", {
				className: "px-1 text-[length:var(--font-size-sm)] text-ink-muted",
				children: [
					"Page ",
					/* @__PURE__ */ W("b", {
						className: "text-ink",
						children: e
					}),
					" of ",
					/* @__PURE__ */ W("b", {
						className: "text-ink",
						children: t
					})
				]
			}),
			_,
			x
		]
	}) : /* @__PURE__ */ G("nav", {
		className: Y("flex items-center", !d && "gap-1", u),
		"aria-label": "Pages",
		children: [
			v,
			g,
			Et(e, t, l).map((t, n) => t === "..." ? /* @__PURE__ */ W("span", {
				className: Y(p(), "cursor-default hover:bg-transparent"),
				children: "..."
			}, `dots-${n}`) : /* @__PURE__ */ W("button", {
				type: "button",
				onClick: () => f(t),
				className: p(t === e),
				children: t
			}, t)),
			_,
			x
		]
	});
};
// src/components/ui/DataTable.tsx
function Ot({ data: e, columns: t, rowActions: n, onView: r, onRowClick: i, onCellClick: a, searchPlaceholder: s = "Search here...", filterOptions: f = ["All Items"], filterKey: p, onFilterChange: m, showFilter: h = !1, filterPosition: g = "left", hideSearch: _ = !1, hideActions: y = !1, rightActions: b, middleContent: S, hidePagination: C = !1, noBorder: w = !1, isLoading: T = !1, pageSize: E = 50, className: D = "", defaultSortKey: O, defaultSortDirection: k = "asc", filterIcon: A, actionsClassName: ee, minimalSearch: j = !1, striped: M = !1, bordered: N = !1, compact: P = !1, onSortedDataChange: F, getRowClassName: te, serverSide: L = !1, totalCount: R, currentPage: z, onPageChange: re, onSortChange: ie, onSearchChange: B, showFooter: ae = !1, selectable: V = !1, selectedIds: oe, onSelectionChange: se }) {
	let [H, ce] = d(f[0]), [K, q] = d(O ? [{
		key: O,
		direction: k
	}] : []), [le, J] = d(""), [ue, de] = d(1), [X, Z] = d(null), Q = u(null), { mounted: fe, active: $ } = ge(X !== null), pe = u(null);
	X !== null && (pe.current = X), o(() => {
		L || de(1);
	}, [
		le,
		H,
		L
	]), o(() => {
		Q.current && (Q.current.scrollTop = 0);
	}, [ue]), o(() => {
		if (!L) return;
		let e = setTimeout(() => {
			B?.(le);
		}, 300);
		return () => clearTimeout(e);
	}, [le, L]), o(() => {
		L && z !== void 0 && de(z);
	}, [z, L]);
	let me = n || [], he = !y && me.length > 0, ve = l(() => t.filter((e) => e.visible !== !1), [t]), ye = l(() => [
		...ve.filter((e) => e.freeze === "left"),
		...ve.filter((e) => e.freeze !== "left" && e.freeze !== "right"),
		...ve.filter((e) => e.freeze === "right")
	], [ve]), be = ye.some((e) => e.freeze), xe = ye.map((e) => e.freeze).lastIndexOf("left"), Se = ye.findIndex((e) => e.freeze === "right"), Ce = u(null), [we, Te] = d([]);
	c(() => {
		let e = Ce.current;
		if (!be || !e) return;
		let t = () => {
			let t = Array.from(e.children).map((e) => e.offsetWidth);
			Te((e) => e.length === t.length && e.every((e, n) => e === t[n]) ? e : t);
		};
		t();
		let n = new ResizeObserver(t);
		return Array.from(e.children).forEach((e) => n.observe(e)), () => n.disconnect();
	}, [
		be,
		ye,
		V,
		he
	]);
	let Ee = +!!V + +!!he, De = (e, t) => {
		if (!e.freeze) return;
		let n = Ee + t, r = (e) => e.reduce((e, t) => e + t, 0);
		return e.freeze === "left" ? { left: r(we.slice(0, n)) } : { right: r(we.slice(n + 1)) };
	}, Oe = (e) => e.align ?? (e.centered ? "center" : e.numeric ? "right" : "left"), ke = {
		left: "",
		center: "text-center",
		right: "text-right"
	}, Ae = {
		left: "",
		center: "justify-center",
		right: "justify-end"
	}, je = (e, t) => {
		let n = {
			...e.width ? {
				width: e.width,
				minWidth: e.width
			} : {},
			...e.minWidth ? { minWidth: e.minWidth } : {},
			...e.maxWidth ? { maxWidth: e.maxWidth } : {},
			...De(e, t)
		};
		return Object.keys(n).length ? n : void 0;
	}, Me = (e, t) => e.maxWidth ? /* @__PURE__ */ W("div", {
		className: e.wrap ? "break-words" : "truncate",
		style: { maxWidth: `calc(${e.maxWidth} - 20px)` },
		children: t
	}) : t, Ne = (e, t = !1) => {
		if (e.sortable === !1) return;
		let n = null;
		if (e.sortKey ? n = e.sortKey : typeof e.accessor == "string" && (n = e.accessor), !n) return;
		if (t && !L) {
			let e = K.find((e) => e.key === n);
			q(e ? K.map((e) => e.key === n ? {
				key: n,
				direction: e.direction === "asc" ? "desc" : "asc"
			} : e) : [...K, {
				key: n,
				direction: "asc"
			}]);
			return;
		}
		let r = "asc";
		K.length === 1 && K[0].key === n && K[0].direction === "asc" && (r = "desc"), q([{
			key: n,
			direction: r
		}]), L && ie?.(String(n), r);
	}, Pe = (e) => {
		ce(e), m?.(e);
	}, Fe = l(() => {
		if (!Array.isArray(e)) return [];
		if (L) return e;
		let t = e;
		if (h && p && H && H !== f[0] && (t = t.filter((e) => String(e[p]) === H)), le.trim()) {
			let e = le.toLowerCase().trim();
			t = t.filter((t) => ve.some((n) => {
				let r = "";
				if (n.searchKey) r = String(t[n.searchKey] ?? "");
				else if (typeof n.accessor == "string") r = String(t[n.accessor] ?? "");
				else if (typeof n.accessor == "function") {
					let e = n.accessor(t, 0);
					typeof e == "string" || typeof e == "number" ? r = String(e) : n.sortKey && (r = String(t[n.sortKey] ?? ""));
				} else n.sortKey && (r = String(t[n.sortKey] ?? ""));
				return r.toLowerCase().includes(e);
			}));
		}
		return t;
	}, [
		e,
		le,
		H,
		ve,
		p,
		h,
		f,
		L
	]), Ie = l(() => L || K.length === 0 ? Fe : [...Fe].sort((e, t) => {
		for (let { key: n, direction: r } of K) {
			let i = e[n], a = t[n];
			if (i === a) continue;
			let o = i < a ? -1 : 1;
			return r === "asc" ? o : -o;
		}
		return 0;
	}), [
		Fe,
		K,
		L
	]);
	o(() => {
		F?.(Ie);
	}, [Ie, F]);
	let Le = Math.ceil((L ? R ?? e.length : Ie.length) / E);
	o(() => {
		ue > Le && Le > 0 && de(Le);
	}, [Le, ue]);
	let Re = (ue - 1) * E, ze = l(() => L ? e : C ? Ie : Ie.slice(Re, Re + E), [
		e,
		Ie,
		Re,
		E,
		C,
		L
	]), Be = (e) => {
		de(e), re?.(e);
	}, [Ve, He] = d([]), Ue = oe ?? Ve, We = l(() => new Set(Ue), [Ue]), Ge = (t) => {
		oe === void 0 && He(t);
		let n = new Set(t);
		se?.(t, (Array.isArray(e) ? e : []).filter((e) => n.has(e.id)));
	}, qe = (e) => {
		Ge(We.has(e) ? Ue.filter((t) => t !== e) : [...Ue, e]);
	}, Je = ze.map((e) => e.id), Ye = Je.filter((e) => We.has(e)).length, Xe = Je.length > 0 && Ye === Je.length, Ze = Ye > 0 && !Xe, Qe = () => {
		if (Xe) {
			let e = new Set(Je);
			Ge(Ue.filter((t) => !e.has(t)));
		} else Ge([...Ue, ...Je.filter((e) => !We.has(e))]);
	}, $e = V ? 34 : 0, et = /* @__PURE__ */ W(Ct, {
		options: f,
		value: H,
		onChange: Pe,
		className: "min-w-[180px]",
		icon: A
	});
	return /* @__PURE__ */ G("div", {
		className: Y("flex flex-col flex-1 min-h-[350px] h-full", !j && "gap-4", D),
		children: [
			!_ && /* @__PURE__ */ G("div", {
				className: Y("flex flex-col lg:flex-row lg:items-center justify-between shrink-0", j ? "border-b border-line" : "gap-3"),
				children: [/* @__PURE__ */ G("div", {
					className: "flex items-center gap-3 flex-1",
					children: [/* @__PURE__ */ W("div", {
						className: "flex-1 min-w-[200px] max-w-[300px]",
						children: /* @__PURE__ */ W(_e, {
							placeholder: s,
							icon: ne,
							clearable: !0,
							onClear: () => J(""),
							value: le,
							onChange: (e) => J(e.target.value),
							className: Y(j && "border-none shadow-none rounded-none focus-within:ring-0 [&_input]:border-none [&_input]:shadow-none [&_input]:rounded-none [&_input]:bg-transparent [&_input]:focus:ring-0 [&_input]:focus:border-none")
						})
					}), h && g === "left" && et]
				}), (b || h && g === "right") && /* @__PURE__ */ G("div", {
					className: "flex items-center gap-3 lg:justify-end flex-wrap lg:flex-nowrap",
					children: [h && g === "right" && et, b]
				})]
			}),
			S,
			/* @__PURE__ */ G("div", {
				className: Y("bg-white flex flex-col flex-1 relative min-h-0", !w && "border border-line rounded-lg overflow-hidden"),
				children: [
					T && /* @__PURE__ */ W("div", {
						className: "absolute inset-0 z-50 bg-white/60 backdrop-blur-[1px] flex items-center justify-center",
						children: /* @__PURE__ */ G("div", {
							className: "flex flex-col items-center gap-2",
							children: [/* @__PURE__ */ W("div", { className: "w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" }), /* @__PURE__ */ W("span", {
								className: "text-[length:var(--font-size-sm)] font-medium text-ink-muted",
								children: "Loading data..."
							})]
						})
					}),
					/* @__PURE__ */ W("div", {
						ref: Q,
						className: "flex-1 overflow-auto min-h-0",
						children: /* @__PURE__ */ G("table", {
							className: "w-full text-left border-separate border-spacing-0 table-auto min-w-full",
							children: [
								/* @__PURE__ */ W("thead", {
									className: "sticky top-0 z-20",
									children: /* @__PURE__ */ G("tr", {
										ref: Ce,
										children: [
											V && /* @__PURE__ */ W("th", {
												className: "sticky left-0 z-30 bg-surface-muted px-[8px] py-[5px] border-b border-r border-line",
												style: {
													width: 34,
													minWidth: 34
												},
												children: /* @__PURE__ */ W(Ke, {
													checked: Xe,
													indeterminate: Ze,
													onChange: Qe,
													disabled: Je.length === 0,
													"aria-label": "Select all rows on this page"
												})
											}),
											he && /* @__PURE__ */ W("th", {
												className: "sticky left-0 z-30 bg-surface-muted px-[5px] py-[5px] text-[length:var(--font-size-base)] font-semibold text-ink-table w-px text-center border-b border-r border-line whitespace-nowrap",
												style: V ? { left: $e } : void 0
											}),
											ye.map((e, t) => {
												let n = e.sortable !== !1 && (typeof e.accessor != "function" || !!e.sortKey), r = e.sortKey || (typeof e.accessor == "string" ? e.accessor : null), i = n && r ? K.findIndex((e) => e.key === r) : -1, a = i !== -1, o = a ? K[i].direction : null;
												return /* @__PURE__ */ W("th", {
													onClick: (t) => n && Ne(e, t.shiftKey),
													className: Y("bg-surface-muted px-[10px] py-[5px] text-[length:var(--font-size-base)] font-semibold text-ink-table group select-none border-b border-line transition-colors", !e.wrap && "whitespace-nowrap", n ? "cursor-pointer hover:bg-surface-skeleton" : "cursor-default", ke[Oe(e)], e.primary ? "w-full" : !e.width && "w-px", N && "border-r last:border-r-0", e.freeze && "sticky z-30", t === xe && "border-r", t === Se && "border-l", e.className),
													style: je(e, t),
													children: /* @__PURE__ */ G("div", {
														className: Y("flex items-center gap-1.5", Ae[Oe(e)]),
														style: e.maxWidth ? { maxWidth: `calc(${e.maxWidth} - 20px)` } : void 0,
														children: [
															e.maxWidth ? /* @__PURE__ */ W("span", {
																className: "truncate",
																children: e.header
															}) : e.header,
															n && /* @__PURE__ */ G("div", {
																className: Y("flex flex-col -space-y-1 transition-opacity", a ? "opacity-100" : "opacity-20 group-hover:opacity-60"),
																children: [/* @__PURE__ */ W(x, {
																	size: 10,
																	strokeWidth: 3,
																	className: o === "asc" ? "text-primary" : ""
																}), /* @__PURE__ */ W(v, {
																	size: 10,
																	strokeWidth: 3,
																	className: o === "desc" ? "text-primary" : ""
																})]
															}),
															a && K.length > 1 && /* @__PURE__ */ W("span", {
																className: "text-[10px] leading-none font-semibold text-ink-muted tabular-nums",
																children: i + 1
															})
														]
													})
												}, t);
											})
										]
									})
								}),
								/* @__PURE__ */ W("tbody", {
									className: "bg-white",
									children: ze.length === 0 ? /* @__PURE__ */ W("tr", { children: /* @__PURE__ */ W("td", {
										colSpan: ve.length + +!!he + +!!V,
										className: "px-[10px] py-12 text-center text-ink-muted text-[length:var(--font-size-base)] border-b border-line",
										children: "No records found."
									}) }) : ze.map((e, t) => /* @__PURE__ */ G("tr", {
										onClick: () => i?.(e),
										className: Y("hover:bg-surface-page transition-colors group", be && "bg-white", M && t % 2 == 1 && "bg-surface-muted", V && We.has(e.id) && "bg-primary-soft", i && "cursor-pointer", te?.(e)),
										children: [
											V && /* @__PURE__ */ W("td", {
												onClick: (e) => e.stopPropagation(),
												className: Y("sticky left-0 z-10 group-hover:bg-surface-page transition-colors px-[8px] py-[2px] border-b border-r border-line-subtle", We.has(e.id) ? "bg-primary-soft" : "bg-white"),
												style: {
													width: 34,
													minWidth: 34
												},
												children: /* @__PURE__ */ W(Ke, {
													checked: We.has(e.id),
													onChange: () => qe(e.id),
													"aria-label": "Select row"
												})
											}),
											he && /* @__PURE__ */ W("td", {
												className: Y("sticky left-0 bg-white group-hover:bg-surface-page transition-colors px-[4px] py-[2px] whitespace-nowrap border-b border-r border-line-subtle w-px", V && We.has(e.id) && "bg-primary-soft", X === e.id ? "z-30" : "z-10", ee),
												style: V ? { left: $e } : void 0,
												children: /* @__PURE__ */ G("div", {
													className: Y("flex items-center justify-center relative", ee?.includes("align-top") && "pt-1"),
													children: [/* @__PURE__ */ G("div", {
														className: Y("inline-flex items-center overflow-hidden bg-white divide-x divide-line", "border border-line rounded"),
														children: [me.filter((e) => !e.showInMoreMenu).map((t, n) => {
															let r = t.disabled?.(e) ?? !1;
															return /* @__PURE__ */ W("button", {
																type: "button",
																onClick: (n) => {
																	n.stopPropagation(), r || t.onClick(e);
																},
																disabled: r,
																className: Y("px-[6px] py-[5px] transition-colors disabled:opacity-30 disabled:hover:bg-transparent", t.className || "text-ink-secondary hover:bg-surface-muted"),
																title: t.title || t.label,
																children: /* @__PURE__ */ W(t.icon, { size: 13 })
															}, n);
														}), me.some((e) => e.showInMoreMenu) && /* @__PURE__ */ W("button", {
															type: "button",
															onClick: (t) => {
																t.stopPropagation(), Z(X === e.id ? null : e.id);
															},
															className: "px-[6px] py-[5px] text-ink-secondary hover:bg-surface-muted transition-colors flex items-center justify-center",
															title: "More actions",
															children: /* @__PURE__ */ W(I, { size: 13 })
														})]
													}), fe && pe.current === e.id && me.some((e) => e.showInMoreMenu) && /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("div", {
														className: Y("fixed inset-0 z-40 transition-opacity duration-100 ease-out", $ ? "opacity-100" : "opacity-0 pointer-events-none"),
														onClick: (e) => {
															e.stopPropagation(), Z(null);
														}
													}), /* @__PURE__ */ W("div", {
														className: Y("absolute left-0 top-full bg-white border border-line rounded-lg shadow-sm z-50 flex flex-col w-auto overflow-hidden divide-y divide-line-subtle origin-top transition-all duration-100 ease-out transform select-none", $ ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-1 pointer-events-none"),
														onClick: (e) => e.stopPropagation(),
														children: me.filter((e) => e.showInMoreMenu).map((t, n) => {
															let r = t.disabled?.(e) ?? !1;
															return /* @__PURE__ */ G("button", {
																type: "button",
																onClick: (n) => {
																	n.stopPropagation(), r || (t.onClick(e), Z(null));
																},
																disabled: r,
																className: Y("flex items-center gap-2 px-3 py-1.5 text-[length:var(--font-size-base)] w-full text-left font-medium transition-colors whitespace-nowrap disabled:opacity-30 disabled:hover:bg-transparent", t.className || "text-ink-secondary hover:bg-surface-subtle"),
																children: [/* @__PURE__ */ W(t.icon, { size: 14 }), /* @__PURE__ */ W("span", { children: t.label })]
															}, n);
														})
													})] })]
												})
											}),
											ye.map((n, i) => /* @__PURE__ */ W("td", {
												onClick: (t) => {
													n.onClick ? (t.stopPropagation(), n.onClick(e)) : n.primary && r ? (t.stopPropagation(), r(e)) : a?.(e, n);
												},
												className: Y("px-[10px] text-[length:var(--font-size-base)] border-b border-line-subtle", P ? "py-[2px]" : "py-[6px]", N && "border-r last:border-r-0", !n.wrap && "whitespace-nowrap", n.primary ? "text-primary font-medium w-full hover:underline cursor-pointer" : Y("text-ink", !n.width && "w-px"), ke[Oe(n)], n.numeric && "font-numeric", (n.onClick || a) && "cursor-pointer", n.freeze && "sticky z-10 bg-inherit", i === xe && "border-r", i === Se && "border-l", n.className),
												style: je(n, i),
												children: Me(n, typeof n.accessor == "function" ? n.accessor(e, (ue - 1) * E + t) : e[n.accessor])
											}, i))
										]
									}, e.id))
								}),
								ae && /* @__PURE__ */ W("tfoot", {
									className: "sticky bottom-0 z-20",
									children: /* @__PURE__ */ G("tr", { children: [
										V && /* @__PURE__ */ W("td", {
											className: "sticky left-0 z-30 bg-surface-muted border-t border-r border-line",
											style: {
												width: 34,
												minWidth: 34
											}
										}),
										he && /* @__PURE__ */ W("td", {
											className: "sticky left-0 z-30 bg-surface-muted border-t border-r border-line",
											style: V ? { left: $e } : void 0
										}),
										ye.map((e, t) => /* @__PURE__ */ W("td", {
											className: Y("bg-surface-muted px-[10px] py-[5px] text-[length:var(--font-size-base)] font-semibold text-ink border-t border-line whitespace-nowrap", ke[Oe(e)], e.numeric && "font-numeric", N && "border-r last:border-r-0", e.freeze && "sticky z-30", t === xe && "border-r", t === Se && "border-l"),
											style: je(e, t),
											children: Me(e, typeof e.footer == "function" ? e.footer(Ie) : e.footer)
										}, t))
									] })
								})
							]
						})
					}),
					!C && /* @__PURE__ */ G("div", {
						className: "px-2 py-1 sm:py-0 sm:h-[30px] flex flex-col sm:flex-row items-center justify-between gap-2 bg-surface-subtle border-t border-line shrink-0 z-20",
						children: [/* @__PURE__ */ G("span", {
							className: "text-[length:var(--font-size-base)] text-ink-muted",
							children: [
								"Showing",
								" ",
								/* @__PURE__ */ W("span", {
									className: "font-bold text-ink",
									children: L ? e.length === 0 ? 0 : Re + 1 : Ie.length === 0 ? 0 : C ? 1 : Re + 1
								}),
								" ",
								"to",
								" ",
								/* @__PURE__ */ W("span", {
									className: "font-bold text-ink",
									children: L ? Math.min(Re + e.length, R ?? 0) : C ? Ie.length : Math.min(Re + E, Ie.length)
								}),
								" ",
								"of",
								" ",
								/* @__PURE__ */ W("span", {
									className: "font-bold text-ink",
									children: L ? R : Ie.length
								}),
								" ",
								"entries"
							]
						}), /* @__PURE__ */ W(Dt, {
							page: ue,
							totalPages: Math.max(1, Le),
							onChange: Be,
							size: "sm",
							showLabels: !0,
							className: Y(T && "pointer-events-none opacity-40")
						})]
					})
				]
			})
		]
	});
}
// src/components/ui/DateNavigator.tsx
var kt = (e) => {
	let t = /* @__PURE__ */ new Date(), n = /* @__PURE__ */ new Date();
	n.setDate(t.getDate() - 1);
	let r = /* @__PURE__ */ new Date();
	r.setDate(t.getDate() + 1);
	let i = e.toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric"
	}), a = e.toLocaleDateString("en-IN", { weekday: "short" });
	return ut(e, t) ? `Today, ${i}` : ut(e, n) ? `Yesterday, ${i}` : ut(e, r) ? `Tomorrow, ${i}` : `${a}, ${i}`;
}, At = (e) => e.toLocaleDateString("en-US", {
	month: "long",
	year: "numeric"
}), jt = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}`, Mt = (e, t) => t === "month" ? new Date(e.getFullYear(), e.getMonth(), 1) : new Date(e.getFullYear(), e.getMonth(), e.getDate()), Nt = ({ value: e, onChange: t, mode: n = "date", minDate: r, maxDate: i, className: a = "", appearance: o = "line" }) => {
	let s = u(null), c = Mt(e, n), l = r ? Mt(r, n) : null, d = i ? Mt(i, n) : null, f = l ? c.getTime() <= l.getTime() : !1, p = d ? c.getTime() >= d.getTime() : !1, m = () => {
		if (!f) {
			if (n === "month") {
				let n = new Date(e.getFullYear(), e.getMonth() - 1, 1);
				if (l && Mt(n, "month").getTime() < l.getTime()) return;
				t(n);
			} else {
				let n = new Date(e);
				if (n.setDate(n.getDate() - 1), l && Mt(n, "date").getTime() < l.getTime()) return;
				t(n);
			}
		}
	}, h = () => {
		if (!p) {
			if (n === "month") {
				let n = new Date(e.getFullYear(), e.getMonth() + 1, 1);
				if (d && Mt(n, "month").getTime() > d.getTime()) return;
				t(n);
			} else {
				let n = new Date(e);
				if (n.setDate(n.getDate() + 1), d && Mt(n, "date").getTime() > d.getTime()) return;
				t(n);
			}
		}
	}, g = (e) => {
		if (e.target.value) {
			if (n === "month") {
				let [n, r] = e.target.value.split("-").map(Number);
				if (n && r) {
					let e = new Date(n, r - 1, 1), i = Mt(e, "month");
					l && i.getTime() < l.getTime() ? e = l : d && i.getTime() > d.getTime() && (e = d), t(e);
				}
			} else {
				let [n, r, i] = e.target.value.split("-").map(Number);
				if (n && r && i) {
					let e = new Date(n, r - 1, i), a = Mt(e, "date");
					l && a.getTime() < l.getTime() ? e = l : d && a.getTime() > d.getTime() && (e = d), t(e);
				}
			}
		}
	};
	return /* @__PURE__ */ G("div", {
		className: `flex items-center justify-between h-[30px] px-0.5 ${{
			line: "bg-white border-b border-line",
			boxed: "bg-white border border-line-input rounded",
			soft: "bg-surface-muted rounded"
		}[o]} select-none ${a}`,
		children: [
			/* @__PURE__ */ W("button", {
				type: "button",
				onClick: m,
				disabled: f,
				className: "p-0.5 rounded text-ink-secondary hover:text-ink hover:bg-surface-subtle active:bg-surface-active transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:text-ink-light",
				title: n === "month" ? "Previous Month" : "Previous Day",
				children: /* @__PURE__ */ W(y, { size: 18 })
			}),
			/* @__PURE__ */ G("div", {
				className: "relative flex items-center justify-center gap-1.5 px-3 py-0.5 rounded hover:bg-surface-subtle active:bg-surface-active cursor-pointer text-[length:var(--font-size-base)] font-semibold text-ink transition-colors",
				children: [/* @__PURE__ */ W("span", { children: n === "month" ? At(e) : kt(e) }), n === "month" ? /* @__PURE__ */ W("input", {
					ref: s,
					type: "month",
					value: jt(e),
					min: r ? jt(r) : void 0,
					max: i ? jt(i) : void 0,
					onChange: g,
					className: "absolute inset-0 opacity-0 cursor-pointer w-full h-full"
				}) : /* @__PURE__ */ W("input", {
					ref: s,
					type: "date",
					value: Xe(e),
					min: r ? Xe(r) : void 0,
					max: i ? Xe(i) : void 0,
					onChange: g,
					className: "absolute inset-0 opacity-0 cursor-pointer w-full h-full"
				})]
			}),
			/* @__PURE__ */ W("button", {
				type: "button",
				onClick: h,
				disabled: p,
				className: "p-0.5 rounded text-ink-secondary hover:text-ink hover:bg-surface-subtle active:bg-surface-active transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:text-ink-light",
				title: n === "month" ? "Next Month" : "Next Day",
				children: /* @__PURE__ */ W(b, { size: 18 })
			})
		]
	});
}, Pt = {
	solid: {
		primary: "bg-primary text-white enabled:hover:bg-primary-hover enabled:active:bg-primary-active border border-primary-hover",
		secondary: "bg-linear-to-b from-white to-surface-grad-light text-ink-strong border border-line-input enabled:hover:border-line-input-hover enabled:hover:to-surface-active enabled:active:brightness-95",
		success: "bg-success text-white enabled:hover:bg-success-text enabled:active:brightness-90 border border-success-text",
		warning: "bg-warning text-warning-on-solid enabled:hover:bg-warning-hover enabled:active:brightness-95 border border-warning-border",
		danger: "bg-danger text-white enabled:hover:bg-danger-hover enabled:active:brightness-90 border border-danger-hover",
		info: "bg-info text-white enabled:hover:bg-info-hover enabled:active:brightness-90 border border-info-hover",
		dark: "bg-surface-dark text-white enabled:hover:bg-surface-dark-hover enabled:active:brightness-90 border border-surface-dark-hover",
		light: "bg-surface-muted text-ink-strong enabled:hover:bg-surface-tint enabled:active:brightness-95 border border-line"
	},
	gradient: {
		primary: "bg-linear-to-r from-primary to-primary-gradient-to text-white enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		secondary: "bg-linear-to-r from-secondary to-secondary-gradient-to text-white enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		success: "bg-linear-to-r from-success to-success-gradient-to text-white enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		warning: "bg-linear-to-r from-warning to-warning-gradient-to text-warning-on-solid enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		danger: "bg-linear-to-r from-danger to-danger-gradient-to text-white enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		info: "bg-linear-to-r from-info to-info-gradient-to text-white enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		dark: "bg-linear-to-r from-surface-dark to-surface-dark-gradient-to text-white enabled:hover:brightness-95 enabled:active:brightness-90 border-none",
		light: "bg-linear-to-r from-white to-surface-tint text-ink-strong enabled:hover:to-line enabled:active:brightness-95 border border-line"
	},
	soft: {
		primary: "bg-primary-soft text-primary enabled:hover:bg-primary-soft-hover enabled:active:brightness-95 border border-transparent",
		secondary: "bg-surface-muted text-ink-muted enabled:hover:bg-surface-tint enabled:active:brightness-95 border border-transparent",
		success: "bg-success-soft text-success-text enabled:hover:bg-success-soft-hover enabled:active:brightness-95 border border-transparent",
		warning: "bg-warning-soft text-warning-text enabled:hover:bg-warning-soft-hover enabled:active:brightness-95 border border-transparent",
		danger: "bg-danger-soft text-danger-text enabled:hover:bg-danger-soft-hover enabled:active:brightness-95 border border-transparent",
		info: "bg-info-soft text-info enabled:hover:bg-info-soft-hover enabled:active:brightness-95 border border-transparent",
		dark: "bg-surface-dark-soft text-ink enabled:hover:bg-surface-dark-soft-hover enabled:active:brightness-95 border border-transparent",
		light: "bg-surface-subtle text-ink-secondary enabled:hover:bg-surface-hover enabled:active:brightness-95 border border-transparent"
	},
	outline: {
		primary: "bg-white text-primary enabled:hover:bg-primary-soft enabled:active:bg-primary-soft-hover border border-primary",
		secondary: "bg-white text-ink-muted enabled:hover:bg-surface-muted enabled:active:bg-surface-tint border border-secondary",
		success: "bg-white text-success-text enabled:hover:bg-success-soft enabled:active:bg-success-soft-hover border border-success",
		warning: "bg-white text-warning-text enabled:hover:bg-warning-soft enabled:active:bg-warning-soft-hover border border-warning",
		danger: "bg-white text-danger-text enabled:hover:bg-danger-soft enabled:active:bg-danger-soft-hover border border-danger",
		info: "bg-white text-info enabled:hover:bg-info-soft enabled:active:bg-info-soft-hover border border-info",
		dark: "bg-white text-ink enabled:hover:bg-surface-dark-soft enabled:active:bg-surface-dark-soft-hover border border-surface-dark",
		light: "bg-white text-ink-secondary enabled:hover:bg-surface-subtle enabled:active:bg-surface-hover border border-line"
	},
	dashed: {
		primary: "bg-white text-primary enabled:hover:bg-primary-soft enabled:active:bg-primary-soft-hover border border-dashed border-primary",
		secondary: "bg-white text-ink-muted enabled:hover:bg-surface-muted enabled:active:bg-surface-tint border border-dashed border-secondary",
		success: "bg-white text-success-text enabled:hover:bg-success-soft enabled:active:bg-success-soft-hover border border-dashed border-success",
		warning: "bg-white text-warning-text enabled:hover:bg-warning-soft enabled:active:bg-warning-soft-hover border border-dashed border-warning",
		danger: "bg-white text-danger-text enabled:hover:bg-danger-soft enabled:active:bg-danger-soft-hover border border-dashed border-danger",
		info: "bg-white text-info enabled:hover:bg-info-soft enabled:active:bg-info-soft-hover border border-dashed border-info",
		dark: "bg-white text-ink enabled:hover:bg-surface-dark-soft enabled:active:bg-surface-dark-soft-hover border border-dashed border-surface-dark",
		light: "bg-white text-ink-secondary enabled:hover:bg-surface-subtle enabled:active:bg-surface-hover border border-dashed border-line"
	},
	text: {
		primary: "bg-transparent text-primary enabled:hover:bg-primary-soft enabled:active:bg-primary-soft-hover border border-transparent",
		secondary: "bg-transparent text-ink-muted enabled:hover:bg-surface-muted enabled:active:bg-surface-tint border border-transparent",
		success: "bg-transparent text-success-text enabled:hover:bg-success-soft enabled:active:bg-success-soft-hover border border-transparent",
		warning: "bg-transparent text-warning-text enabled:hover:bg-warning-soft enabled:active:bg-warning-soft-hover border border-transparent",
		danger: "bg-transparent text-danger-text enabled:hover:bg-danger-soft enabled:active:bg-danger-soft-hover border border-transparent",
		info: "bg-transparent text-info enabled:hover:bg-info-soft enabled:active:bg-info-soft-hover border border-transparent",
		dark: "bg-transparent text-ink enabled:hover:bg-surface-dark-soft enabled:active:bg-surface-dark-soft-hover border border-transparent",
		light: "bg-transparent text-ink-secondary enabled:hover:bg-surface-subtle enabled:active:bg-surface-hover border border-transparent"
	}
}, Ft = {
	ghost: "bg-transparent text-ink-muted enabled:hover:bg-surface-muted enabled:hover:text-ink enabled:active:bg-surface-tint border-none",
	link: "bg-transparent text-primary enabled:hover:underline enabled:active:opacity-75 border-none"
}, It = ["solid", "gradient"], Lt = ({ children: e, variant: t = "primary", appearance: n = "solid", icon: r, iconPosition: i = "left", className: a = "", loading: o, disabled: s, size: c = "md", pill: l = !1, fullWidth: u = !1, ...d }) => {
	let f = t === "ghost" || t === "link", p = f ? Ft[t] : Pt[n][t], m = !f && It.includes(n) ? "shadow-2xs" : "";
	return /* @__PURE__ */ W("button", {
		className: `inline-flex items-center justify-center font-semibold transition-all duration-150 ease-out whitespace-nowrap cursor-pointer select-none enabled:active:scale-[0.98] enabled:active:shadow-none disabled:opacity-45 disabled:saturate-50 disabled:shadow-none disabled:cursor-not-allowed ${l ? "rounded-full" : "rounded"} ${m} ${p} ${{
			xs: "h-6 px-2 text-[length:var(--font-size-xs)] gap-1",
			sm: "h-7 px-2.5 text-[length:var(--font-size-sm)] gap-1.5",
			md: "h-[30px] px-3.5 text-[length:var(--font-size-base)] gap-1.5",
			lg: "h-10 px-5 text-[length:var(--font-size-md)] gap-2",
			xl: "h-12 px-6 text-[length:var(--font-size-lg)] gap-2",
			icon: "h-[30px] w-[30px] p-0 text-[length:var(--font-size-base)]"
		}[c]} ${u ? "w-full" : ""} ${a}`,
		disabled: s || o,
		...d,
		children: o ? /* @__PURE__ */ W("div", { className: "w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ G(U, { children: [
			r && i === "left" && /* @__PURE__ */ W(r, {
				size: 16,
				strokeWidth: 2.5
			}),
			e,
			r && i === "right" && /* @__PURE__ */ W(r, {
				size: 16,
				strokeWidth: 2.5
			})
		] })
	});
}, Rt = (e, t, n, r, i, a) => {
	let o = r.cropX, s = r.cropY, c = r.cropW, l = r.cropH;
	if (e === "move") return o = Math.max(0, Math.min(r.cropX + t, a.width - c)), s = Math.max(0, Math.min(r.cropY + n, a.height - l)), {
		x: o,
		y: s,
		w: c,
		h: l
	};
	if (e === "se") c = Math.max(50, r.cropW + t), l = c / i, s + l > a.height && (l = a.height - s, c = l * i), o + c > a.width && (c = a.width - o, l = c / i);
	else if (e === "sw") {
		c = Math.max(50, r.cropW - t), l = c / i;
		let e = r.cropX + (r.cropW - c);
		e < 0 && (e = 0, c = r.cropX + r.cropW, l = c / i), s + l > a.height && (l = a.height - s, c = l * i, e = r.cropX + r.cropW - c), o = e;
	} else if (e === "ne") {
		c = Math.max(50, r.cropW + t), l = c / i;
		let e = r.cropY + (r.cropH - l);
		e < 0 && (e = 0, l = r.cropY + r.cropH, c = l * i), o + c > a.width && (c = a.width - o, l = c / i, e = r.cropY + r.cropH - l), s = e;
	} else if (e === "nw") {
		c = Math.max(50, r.cropW - t), l = c / i;
		let e = r.cropX + (r.cropW - c), n = r.cropY + (r.cropH - l);
		e < 0 && (e = 0, c = r.cropX + r.cropW, l = c / i, n = r.cropY + r.cropH - l), n < 0 && (n = 0, l = r.cropY + r.cropH, c = l * i, e = r.cropX + r.cropW - c), o = e, s = n;
	}
	return {
		x: o,
		y: s,
		w: c,
		h: l
	};
}, zt = ({ isOpen: e, onClose: t, onCapture: n, title: r = "Capture Photo", cropOptions: i = !1, defaultAspectRatio: a = 1, autoCropWithMask: s = !1, lockAspectRatio: c = !1 }) => {
	let l = u(null), p = u(null), m = u(null), h = u(null), { mounted: g, active: _ } = ge(e), [v, y] = d(null), [b, x] = d(null), [S, C] = d("environment"), [w, T] = d(!1), [E, D] = d(1), [O, k] = d(3), [A, ee] = d(!1), [j, M] = d(!1), N = u(0), F = u(1), [te, I] = d(null), [L, ne] = d(!1), [re, ie] = d({
		width: 0,
		height: 0
	}), [B, ae] = d({
		width: 0,
		height: 0
	}), [V, se] = d({
		width: 0,
		height: 0
	}), [q, le] = d({
		x: 0,
		y: 0,
		w: 0,
		h: 0
	}), [J, Y] = d(a), [ue, de] = d(!1), [X, Z] = d(null), [Q, fe] = d({
		x: 0,
		y: 0,
		cropX: 0,
		cropY: 0,
		cropW: 0,
		cropH: 0
	}), [$, pe] = d({
		width: window.innerWidth,
		height: window.innerHeight
	});
	o(() => {
		let e = () => {
			pe({
				width: window.innerWidth,
				height: window.innerHeight
			});
		};
		return window.addEventListener("resize", e), () => {
			window.removeEventListener("resize", e);
		};
	}, []);
	let me = (e, t, n) => {
		let r = Math.min(e, t) * .96, i = r / n;
		return r > e - 16 && (r = e - 16, i = r / n), i > t - 180 && (i = t - 180, r = i * n), {
			w: Math.round(r),
			h: Math.round(i)
		};
	};
	o(() => {
		if (!L || !h.current) return;
		let e = () => {
			h.current && ie({
				width: h.current.clientWidth,
				height: h.current.clientHeight
			});
		};
		e();
		let t = new ResizeObserver(() => {
			e();
		});
		return t.observe(h.current), () => {
			t.disconnect();
		};
	}, [L]), o(() => {
		if (!B.width || !re.width) return;
		let e = re.width - 16, t = re.height - 16;
		if (e <= 0 || t <= 0) return;
		let n = B.width / B.height, r = e / t, i = e, a = t;
		n > r ? (i = e, a = e / n) : (a = t, i = t * n);
		let o = {
			width: Math.round(i),
			height: Math.round(a)
		};
		se(o);
		let s = Math.min(o.width, o.height) * .96, c = s / J;
		s > o.width && (s = o.width, c = s / J), c > o.height && (c = o.height, s = c * J), le({
			x: Math.round((o.width - s) / 2),
			y: Math.round((o.height - c) / 2),
			w: Math.round(s),
			h: Math.round(c)
		});
	}, [
		B,
		re,
		J
	]), o(() => (e ? L || he() : (xe(), ne(!1), I(null), Y(a)), () => {
		xe();
	}), [
		e,
		S,
		L,
		a
	]);
	let he = async () => {
		T(!0), x(null), D(1), v && v.getTracks().forEach((e) => e.stop());
		try {
			let e = {
				video: {
					facingMode: S,
					width: { ideal: 1920 },
					height: { ideal: 1080 }
				},
				audio: !1
			}, t = await navigator.mediaDevices.getUserMedia(e);
			y(t);
			let n = t.getVideoTracks()[0];
			if (n) {
				let e = n.getCapabilities ? n.getCapabilities() : {};
				e.zoom ? (ee(!0), k(Math.min(e.zoom.max || 5, 5))) : (ee(!1), k(3));
			}
			l.current && (l.current.srcObject = t);
		} catch (e) {
			console.error("Camera access error:", e), x("Could not access camera. Please verify camera permissions or select another camera device.");
		} finally {
			T(!1);
		}
	}, _e = async (e) => {
		let t = Math.max(1, Math.min(e, O));
		if (D(t), v) {
			let e = v.getVideoTracks()[0];
			if (e && (e.getCapabilities ? e.getCapabilities() : {}).zoom && e.applyConstraints) try {
				await e.applyConstraints({ advanced: [{ zoom: t }] });
			} catch (e) {
				console.log("Hardware zoom constraint failed, fallback to digital zoom:", e);
			}
		}
	}, ve = (e) => {
		if (e.touches.length === 2) {
			let t = e.touches[0], n = e.touches[1], r = Math.hypot(t.clientX - n.clientX, t.clientY - n.clientY);
			N.current = r, F.current = E, M(!0);
		}
	}, ye = (e) => {
		if (e.touches.length === 2 && N.current > 0) {
			let t = e.touches[0], n = e.touches[1], r = Math.hypot(t.clientX - n.clientX, t.clientY - n.clientY) / N.current, i = Math.round(F.current * r * 10) / 10;
			_e(i);
		}
	}, be = (e) => {
		e.touches.length < 2 && (N.current = 0, M(!1));
	}, xe = () => {
		v && (v.getTracks().forEach((e) => e.stop()), y(null));
	}, Se = () => {
		xe(), t();
	}, Ce = () => {
		if (!l.current) return;
		let e = l.current, t = p.current || document.createElement("canvas"), r = e.videoWidth || 640, a = e.videoHeight || 480, o = A ? 1 : E;
		if (s && !i) {
			let i = window.innerWidth, s = window.innerHeight, c = me(i, s, J), l = (i - c.w) / 2, u = (s - c.h) / 2, d = Math.max(i / r, s / a) * o, f = r * d, p = a * d, m = (i - f) / 2, h = (s - p) / 2, g = (l - m) / d, _ = (u - h) / d, v = c.w / d, y = c.h / d;
			t.width = v, t.height = y;
			let b = t.getContext("2d");
			b && (b.drawImage(e, g, _, v, y, 0, 0, v, y), t.toBlob((e) => {
				e && (n(new File([e], `captured_photo_${Date.now()}.jpg`, { type: "image/jpeg" })), Se());
			}, "image/jpeg", .9));
			return;
		}
		let c = r / o, u = a / o, d = (r - c) / 2, f = (a - u) / 2;
		t.width = c, t.height = u;
		let m = t.getContext("2d");
		if (m) {
			m.drawImage(e, d, f, c, u, 0, 0, c, u);
			let r = t.toDataURL("image/jpeg", .9);
			i ? (xe(), I(r), ne(!0)) : t.toBlob((e) => {
				e && (n(new File([e], `captured_photo_${Date.now()}.jpg`, { type: "image/jpeg" })), Se());
			}, "image/jpeg", .9);
		}
	}, we = () => {
		C((e) => e === "user" ? "environment" : "user");
	}, Te = (e) => {
		let t = e.currentTarget;
		ae({
			width: t.naturalWidth,
			height: t.naturalHeight
		});
	}, Ee = (e) => {
		Y(e);
	}, De = (e, t) => {
		e.preventDefault(), e.stopPropagation(), de(!0), Z(t), fe({
			x: e.clientX,
			y: e.clientY,
			cropX: q.x,
			cropY: q.y,
			cropW: q.w,
			cropH: q.h
		}), e.currentTarget.setPointerCapture(e.pointerId);
	}, Oe = (e) => {
		if (!ue || !X) return;
		e.preventDefault();
		let t = e.clientX - Q.x, n = e.clientY - Q.y, r = Rt(X, t, n, Q, J, V);
		le(r);
	}, ke = (e) => {
		ue && (de(!1), Z(null), e.currentTarget.releasePointerCapture(e.pointerId));
	};
	return g ? K(/* @__PURE__ */ W("div", {
		className: `fixed inset-0 bg-black z-[9999] flex flex-col justify-between select-none overflow-hidden font-sans transition-opacity duration-150 ease-out ${_ ? "opacity-100" : "opacity-0 pointer-events-none"}`,
		children: L ? /* @__PURE__ */ G(U, { children: [
			/* @__PURE__ */ G("div", {
				className: "relative z-10 w-full px-6 py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-white shrink-0",
				children: [/* @__PURE__ */ W("h2", {
					className: "text-[length:var(--font-size-xl)] font-semibold tracking-wide drop-shadow-md",
					children: "Crop Photo"
				}), /* @__PURE__ */ W("button", {
					type: "button",
					onClick: Se,
					className: "p-2 bg-black/20 hover:bg-white/10 active:bg-white/20 rounded-full transition-colors",
					title: "Close",
					children: /* @__PURE__ */ W(oe, { size: 22 })
				})]
			}),
			/* @__PURE__ */ W("div", {
				ref: h,
				className: "flex-1 w-full flex items-center justify-center p-4 min-h-0 bg-black",
				children: /* @__PURE__ */ W("div", {
					className: "relative overflow-hidden select-none max-h-full max-w-full flex items-center justify-center",
					children: /* @__PURE__ */ G("div", {
						className: "relative overflow-hidden",
						style: {
							width: V.width || "auto",
							height: V.height || "auto"
						},
						children: [/* @__PURE__ */ W("img", {
							ref: m,
							src: te || "",
							alt: "Captured preview",
							onLoad: Te,
							className: "max-h-full max-w-full object-contain pointer-events-none block"
						}), V.width > 0 && /* @__PURE__ */ G("div", {
							onPointerDown: (e) => De(e, "move"),
							onPointerMove: Oe,
							onPointerUp: ke,
							className: "absolute cursor-move border-2 border-white select-none touch-none z-10",
							style: {
								left: `${q.x}px`,
								top: `${q.y}px`,
								width: `${q.w}px`,
								height: `${q.h}px`,
								boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)"
							},
							children: [
								/* @__PURE__ */ W("div", { className: "absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-primary" }),
								/* @__PURE__ */ W("div", { className: "absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-primary" }),
								/* @__PURE__ */ W("div", { className: "absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-primary" }),
								/* @__PURE__ */ W("div", { className: "absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-primary" }),
								/* @__PURE__ */ W("div", {
									onPointerDown: (e) => De(e, "nw"),
									onPointerMove: Oe,
									onPointerUp: ke,
									className: "absolute -top-3.5 -left-3.5 w-7 h-7 flex items-center justify-center cursor-nwse-resize z-20",
									children: /* @__PURE__ */ W("div", { className: "w-3 h-3 bg-white border border-primary rounded-full shadow-md" })
								}),
								/* @__PURE__ */ W("div", {
									onPointerDown: (e) => De(e, "ne"),
									onPointerMove: Oe,
									onPointerUp: ke,
									className: "absolute -top-3.5 -right-3.5 w-7 h-7 flex items-center justify-center cursor-nesw-resize z-20",
									children: /* @__PURE__ */ W("div", { className: "w-3 h-3 bg-white border border-primary rounded-full shadow-md" })
								}),
								/* @__PURE__ */ W("div", {
									onPointerDown: (e) => De(e, "sw"),
									onPointerMove: Oe,
									onPointerUp: ke,
									className: "absolute -bottom-3.5 -left-3.5 w-7 h-7 flex items-center justify-center cursor-nesw-resize z-20",
									children: /* @__PURE__ */ W("div", { className: "w-3 h-3 bg-white border border-primary rounded-full shadow-md" })
								}),
								/* @__PURE__ */ W("div", {
									onPointerDown: (e) => De(e, "se"),
									onPointerMove: Oe,
									onPointerUp: ke,
									className: "absolute -bottom-3.5 -right-3.5 w-7 h-7 flex items-center justify-center cursor-nwse-resize z-20",
									children: /* @__PURE__ */ W("div", { className: "w-3 h-3 bg-white border border-primary rounded-full shadow-md" })
								})
							]
						})]
					})
				})
			}),
			/* @__PURE__ */ G("div", {
				className: "relative z-10 w-full bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col items-center gap-6 px-6 py-6 text-white shrink-0 pb-8",
				children: [!c && /* @__PURE__ */ G("div", {
					className: "flex items-center gap-3 overflow-x-auto max-w-full py-1",
					children: [
						/* @__PURE__ */ W("button", {
							type: "button",
							onClick: () => Ee(1),
							className: `px-3 py-1 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${J === 1 ? "bg-white text-black border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
							children: "1:1 (Square)"
						}),
						/* @__PURE__ */ W("button", {
							type: "button",
							onClick: () => Ee(.75),
							className: `px-3 py-1 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${J === .75 ? "bg-white text-black border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
							children: "3:4 (Portrait)"
						}),
						/* @__PURE__ */ W("button", {
							type: "button",
							onClick: () => Ee(4 / 3),
							className: `px-3 py-1 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${J === 4 / 3 ? "bg-white text-black border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
							children: "4:3 (Landscape)"
						})
					]
				}), /* @__PURE__ */ G("div", {
					className: "w-full max-w-sm flex items-center justify-between gap-4 pt-1",
					children: [
						/* @__PURE__ */ W(Lt, {
							type: "button",
							variant: "secondary",
							onClick: () => {
								ne(!1), I(null);
							},
							className: "flex-1 !h-[30px] !rounded !bg-white/10 hover:!bg-white/20 active:!bg-white/30 !text-white !border-white/10",
							children: "Recapture"
						}),
						/* @__PURE__ */ G("button", {
							type: "button",
							onClick: () => {
								if (!te) return;
								let e = new Image();
								e.src = te, e.onload = () => {
									let t = document.createElement("canvas"), n = t.getContext("2d");
									if (!n) return;
									t.width = e.naturalHeight, t.height = e.naturalWidth, n.translate(t.width / 2, t.height / 2), n.rotate(90 * Math.PI / 180), n.drawImage(e, -e.naturalWidth / 2, -e.naturalHeight / 2);
									let r = t.toDataURL("image/jpeg", .9);
									I(r);
								};
							},
							className: "px-3 h-[30px] bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded transition-colors border border-white/10 flex items-center justify-center gap-1.5 text-[length:var(--font-size-base)] font-semibold flex-1",
							title: "Rotate",
							children: [/* @__PURE__ */ W(z, { size: 14 }), /* @__PURE__ */ W("span", { children: "Rotate" })]
						}),
						/* @__PURE__ */ W(Lt, {
							type: "button",
							variant: "primary",
							onClick: () => {
								if (!B.width || !V.width || !te) return;
								let e = new Image();
								e.src = te, e.onload = () => {
									let t = document.createElement("canvas"), r = t.getContext("2d");
									if (!r) return;
									let i = B.width / V.width, a = B.height / V.height, o = q.x * i, s = q.y * a, c = q.w * i, l = q.h * a;
									t.width = c, t.height = l, r.drawImage(e, o, s, c, l, 0, 0, c, l), t.toBlob((e) => {
										e && (n(new File([e], `captured_photo_${Date.now()}.jpg`, { type: "image/jpeg" })), Se());
									}, "image/jpeg", .9);
								};
							},
							className: "flex-1 !h-[30px] !rounded shadow-lg shadow-primary/20",
							children: "Save Crop"
						})
					]
				})]
			})
		] }) : /* @__PURE__ */ G(U, { children: [
			/* @__PURE__ */ G("div", {
				className: "absolute inset-0 z-0 overflow-hidden touch-none",
				onTouchStart: ve,
				onTouchMove: ye,
				onTouchEnd: be,
				children: [/* @__PURE__ */ W("video", {
					ref: l,
					autoPlay: !0,
					playsInline: !0,
					muted: !0,
					style: {
						transform: !A && E > 1 ? `scale(${E})` : "none",
						transformOrigin: "center center",
						transition: j ? "none" : "transform 0.15s ease-out"
					},
					className: "w-full h-full object-cover"
				}), /* @__PURE__ */ W("canvas", {
					ref: p,
					className: "hidden"
				})]
			}),
			s && /* @__PURE__ */ W("div", {
				className: "absolute inset-0 z-[5] pointer-events-none flex items-center justify-center",
				children: /* @__PURE__ */ G("div", {
					className: "border border-white/80 relative select-none",
					style: {
						width: `${me($.width, $.height, J).w}px`,
						height: `${me($.width, $.height, J).h}px`,
						boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.6)"
					},
					children: [
						/* @__PURE__ */ W("div", { className: "absolute -top-[2px] -left-[2px] w-4 h-4 border-t-[3px] border-l-[3px] border-primary" }),
						/* @__PURE__ */ W("div", { className: "absolute -top-[2px] -right-[2px] w-4 h-4 border-t-[3px] border-r-[3px] border-primary" }),
						/* @__PURE__ */ W("div", { className: "absolute -bottom-[2px] -left-[2px] w-4 h-4 border-b-[3px] border-l-[3px] border-primary" }),
						/* @__PURE__ */ W("div", { className: "absolute -bottom-[2px] -right-[2px] w-4 h-4 border-b-[3px] border-r-[3px] border-primary" })
					]
				})
			}),
			/* @__PURE__ */ G("div", {
				className: "relative z-10 w-full px-6 py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-white",
				children: [/* @__PURE__ */ W("h2", {
					className: "text-[length:var(--font-size-xl)] font-semibold tracking-wide drop-shadow-md",
					children: r
				}), /* @__PURE__ */ W("button", {
					type: "button",
					onClick: Se,
					className: "p-2 bg-black/20 hover:bg-white/10 active:bg-white/20 rounded-full transition-colors",
					title: "Close",
					children: /* @__PURE__ */ W(oe, { size: 22 })
				})]
			}),
			(w || b) && /* @__PURE__ */ G("div", {
				className: "absolute inset-0 z-[6] flex flex-col items-center justify-center bg-black/60 p-6 text-center text-white",
				children: [w && /* @__PURE__ */ G("div", {
					className: "flex flex-col items-center space-y-3",
					children: [/* @__PURE__ */ W(P, { className: "w-10 h-10 animate-spin text-primary" }), /* @__PURE__ */ W("span", {
						className: "text-[length:var(--font-size-md)] font-medium tracking-wide drop-shadow-sm",
						children: "Initializing camera..."
					})]
				}), b && /* @__PURE__ */ G("div", {
					className: "flex flex-col items-center max-w-sm space-y-4 bg-black/80 p-6 rounded border border-white/10 shadow-2xl",
					children: [
						/* @__PURE__ */ W(f, { className: "w-10 h-10 text-danger" }),
						/* @__PURE__ */ W("p", {
							className: "text-[length:var(--font-size-md)] font-medium leading-relaxed",
							children: b
						}),
						/* @__PURE__ */ W("button", {
							type: "button",
							onClick: he,
							className: "px-4 py-2 bg-primary hover:bg-primary-hover active:bg-primary-active rounded text-[length:var(--font-size-base)] font-semibold transition-colors shadow-lg",
							children: "Retry Camera"
						})
					]
				})]
			}),
			/* @__PURE__ */ G("div", {
				className: "relative z-10 w-full bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col items-center gap-4 px-6 py-6 pb-8 mt-auto",
				children: [
					/* @__PURE__ */ G("div", {
						className: "flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1 rounded border border-white/10 shadow-lg",
						children: [
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: () => _e(Math.max(1, Math.round((E - .5) * 10) / 10)),
								disabled: w || !!b || E <= 1,
								className: "p-1 text-white/80 hover:text-white disabled:opacity-30 transition-all",
								title: "Zoom Out",
								children: /* @__PURE__ */ W(ce, { size: 16 })
							}),
							[
								1,
								2,
								3
							].filter((e) => e <= O).map((e) => /* @__PURE__ */ G("button", {
								type: "button",
								onClick: () => _e(e),
								disabled: w || !!b,
								className: `w-7 h-7 rounded text-[length:var(--font-size-xs)] font-bold transition-all ${Math.abs(E - e) < .2 ? "bg-white text-black shadow-sm" : "bg-transparent text-white/80 hover:text-white hover:bg-white/10"}`,
								children: [e, "x"]
							}, e)),
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: () => _e(Math.min(O, Math.round((E + .5) * 10) / 10)),
								disabled: w || !!b || E >= O,
								className: "p-1 text-white/80 hover:text-white disabled:opacity-30 transition-all",
								title: "Zoom In",
								children: /* @__PURE__ */ W(H, { size: 16 })
							})
						]
					}),
					s && !c && /* @__PURE__ */ G("div", {
						className: "flex items-center gap-3 overflow-x-auto max-w-full py-1",
						children: [
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: () => Ee(1),
								className: `px-3 py-1.5 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${J === 1 ? "bg-white text-black border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
								children: "1:1 (Square)"
							}),
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: () => Ee(.75),
								className: `px-3 py-1.5 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${J === .75 ? "bg-white text-black border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
								children: "3:4 (Portrait)"
							}),
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: () => Ee(4 / 3),
								className: `px-3 py-1.5 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${J === 4 / 3 ? "bg-white text-black border-white" : "bg-white/10 hover:bg-white/20 text-white border-white/10"}`,
								children: "4:3 (Landscape)"
							})
						]
					}),
					/* @__PURE__ */ G("div", {
						className: "w-full flex items-center justify-around",
						children: [
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: we,
								disabled: w || !!b,
								className: "p-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full transition-all disabled:opacity-30 disabled:pointer-events-none shadow-md backdrop-blur-sm",
								title: "Switch Camera",
								children: /* @__PURE__ */ W(R, { className: "w-6 h-6" })
							}),
							s && /* @__PURE__ */ W("button", {
								type: "button",
								onClick: () => Y((e) => 1 / e),
								disabled: w || !!b,
								className: "p-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full transition-all disabled:opacity-30 disabled:pointer-events-none shadow-md backdrop-blur-sm",
								title: "Rotate Mask",
								children: /* @__PURE__ */ W(z, { className: "w-6 h-6" })
							}),
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: Ce,
								disabled: w || !!b,
								className: "w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border-4 border-white transition-all disabled:opacity-30 disabled:pointer-events-none shadow-xl backdrop-blur-sm",
								title: "Capture Photo",
								children: /* @__PURE__ */ W("div", { className: "w-14 h-14 bg-white rounded-full" })
							}),
							/* @__PURE__ */ W("button", {
								type: "button",
								onClick: Se,
								className: "p-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full transition-all shadow-md backdrop-blur-sm",
								title: "Cancel",
								children: /* @__PURE__ */ W(oe, { className: "w-6 h-6" })
							})
						]
					})
				]
			})
		] })
	}), document.body) : null;
}, Bt = 0, Vt = 0, Ht = [], Ut = !1, Wt = !1, Gt = () => {
	if (Vt > 0) {
		Vt--;
		return;
	}
	Bt > 0 && Bt--;
	let e = Ht[Ht.length - 1];
	e && e.onClose();
}, Kt = () => {
	!Ut && typeof window < "u" && (window.addEventListener("popstate", Gt), Ut = !0);
}, qt = () => {
	Vt++, Bt > 0 && Bt--, history.back(), setTimeout(() => {
		Vt > 0 && Vt--;
	}, 300);
}, Jt = () => {
	let e = Ht.length;
	if (e > Bt) {
		let t = e - Bt;
		for (let e = 0; e < t; e++) history.pushState({ modal: !0 }, ""), Bt++;
	} else if (Bt > e) {
		if (!history.state?.modal) {
			Bt = e;
			return;
		}
		let t = Bt - e;
		for (let e = 0; e < t; e++) qt();
	}
}, Yt = () => {
	Wt || (Wt = !0, Promise.resolve().then(() => {
		Wt = !1, Jt();
	}));
}, Xt = 150, Zt = {
	from: "opacity-0",
	open: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-100",
	closing: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-0 pointer-events-none"
}, Qt = {
	from: "opacity-0 scale-95 translate-y-1",
	open: "transition-[opacity,scale,translate] duration-150 ease-out motion-reduce:transition-none opacity-100 scale-100 translate-y-0",
	closing: "transition-[opacity,scale,translate] duration-150 ease-out motion-reduce:transition-none opacity-0 scale-95 translate-y-1 pointer-events-none"
}, $t = "var(--radius-detail-modal)", en = {
	borderTopLeftRadius: $t,
	borderTopRightRadius: $t
}, tn = {
	borderBottomLeftRadius: $t,
	borderBottomRightRadius: $t
}, nn = ({ isOpen: e, onClose: t, title: n, children: r, footer: i, maxWidth: a = "max-w-md", noPadding: s = !1, allowOverflow: c = !1, closeOnBackdropClick: l = !0, position: d = "center", compact: f = !1, className: p = "" }) => {
	let m = u(null), h = u("");
	h.current ||= Math.random().toString(36).substring(2, 9);
	let g = u(t);
	o(() => {
		g.current = t;
	}, [t]);
	let { shouldRender: _, phase: v, requestClose: y } = we(e, t, Xt);
	return o(() => {
		if (Kt(), e) {
			let e = h.current;
			Ht.findIndex((t) => t.id === e) === -1 && Ht.push({
				id: e,
				onClose: () => {
					l && g.current();
				}
			}), Yt();
			let t = (e) => {
				e.key === "Escape" && l && y();
			}, n = document.body.style.overflow;
			return document.body.style.overflow = "hidden", window.addEventListener("keydown", t), () => {
				document.body.style.overflow = n || "unset", window.removeEventListener("keydown", t);
				let r = Ht.findIndex((t) => t.id === e);
				r !== -1 && Ht.splice(r, 1), Yt();
			};
		}
	}, [e, l]), _ ? K(/* @__PURE__ */ G("div", {
		className: `fixed inset-0 z-[100] flex ${{
			center: "items-center",
			top: "items-start",
			bottom: "items-end"
		}[d]} justify-center p-4 ${v === "closing" ? "pointer-events-none" : ""}`,
		children: [/* @__PURE__ */ W("div", {
			className: `fixed inset-0 bg-surface-dark/40 ${Zt[v]}`,
			onClick: () => {
				l && y();
			}
		}), /* @__PURE__ */ G("div", {
			ref: m,
			className: `relative w-full ${a} bg-white shadow-sm border border-line-input flex flex-col max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-4rem)] ${Qt[v]} ${p}`,
			style: { borderRadius: $t },
			role: "dialog",
			"aria-modal": "true",
			children: [
				/* @__PURE__ */ G("div", {
					className: `${f ? "pl-3 pr-2" : "pl-4 pr-2"} border-b border-line flex items-center justify-between bg-surface-muted shrink-0`,
					style: {
						height: "var(--detail-modal-header-height)",
						...en
					},
					children: [/* @__PURE__ */ W("h2", {
						className: "text-[length:var(--font-size-md)] font-semibold text-ink-heading",
						children: n
					}), /* @__PURE__ */ W("button", {
						onClick: y,
						className: "p-1 text-ink-muted hover:bg-surface-tint hover:text-ink rounded cursor-pointer transition-colors",
						children: /* @__PURE__ */ W(oe, { size: 18 })
					})]
				}),
				/* @__PURE__ */ W("div", {
					className: `${s ? "p-0" : f ? "px-3 py-2.5" : "p-4"} text-[length:var(--font-size-base)] text-ink flex-1 relative ${c ? "overflow-visible z-10" : "overflow-y-auto z-0"}`,
					style: i ? void 0 : tn,
					children: r
				}),
				i && /* @__PURE__ */ W("div", {
					className: "border-t border-line bg-surface-subtle flex items-center justify-end gap-2 shrink-0",
					style: {
						padding: "var(--detail-modal-footer-padding)",
						...tn
					},
					children: i
				})
			]
		})]
	}), document.body) : null;
}, rn = (e) => e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(2)} MB`, an = (e) => e.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(e.name), on = (e, t) => {
	if (!t || t.trim() === "*" || t.trim() === "*/*") return !0;
	let n = t.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean), r = e.type.toLowerCase(), i = e.name.toLowerCase();
	return n.some((e) => e.startsWith(".") ? i.endsWith(e) : e.endsWith("/*") ? r.startsWith(e.slice(0, -1)) : r === e);
}, sn = (e) => an(e) ? j : /\.csv$|\.xlsx?$|\.ods$/i.test(e.name) || e.type.includes("spreadsheet") || e.type.includes("excel") ? D : /\.pdf$|\.docx?$|\.txt$/i.test(e.name) || e.type.includes("pdf") || e.type.includes("text") ? O : E, cn = ({ label: e, required: t = !1, value: n, onChange: r, variant: i = "dropzone", appearance: a = "dashed", size: c = "md", accept: f, multiple: p = !1, maxFiles: m, maxSizeMB: g = 5, title: _, subtitle: v, buttonText: y = "Upload File", placeholder: b = "Choose a file...", hint: x, error: S, success: C, disabled: T = !1, loading: E = !1, progress: D, pill: O = !1, showPreview: k = !0, allowCamera: A = !1, cameraTitle: ee = "Take Photo", className: M = "" }) => {
	let N = s(), P = u(null), [F, te] = d([]), [I, R] = d(!1), [z, ne] = d(""), [re, ie] = d(!1), [B, se] = d(null), H = n === void 0 ? F : n, ce = l(() => i === "avatar" || i === "card" || (f ? f.includes("image") && !f.includes("pdf") : !1), [i, f]), K = _ ?? (ce ? "Drop images here or click to upload" : "Drop files here or click to upload"), q = v ?? (ce ? `Max image size: ${g}MB` : `Max file size: ${g}MB`), le = f ?? (i === "avatar" || i === "card" ? "image/*" : void 0), J = l(() => {
		let e = /* @__PURE__ */ new Map();
		return H.forEach((t) => {
			an(t) && e.set(t, URL.createObjectURL(t));
		}), e;
	}, [H]);
	o(() => () => {
		J.forEach((e) => URL.revokeObjectURL(e));
	}, [J]);
	let ue = (e) => {
		n === void 0 && te(e), r?.(e);
	}, de = (e) => {
		if (T || E) return;
		let t = Array.from(e);
		if (t.length === 0) return;
		let n = g * 1024 * 1024, r = [], i = "";
		for (let e of t) on(e, le) ? g > 0 && e.size > n ? i = `"${e.name}" exceeds ${g}MB limit.` : r.push(e) : i = `"${e.name}" file type is not allowed.`;
		if (ne(i), r.length === 0) return;
		if (!p) {
			ue([r[0]]);
			return;
		}
		let a = [...H, ...r];
		m && a.length > m ? (ne(`Maximum ${m} files allowed.`), ue(a.slice(0, m))) : ue(a);
	}, X = (e) => {
		T || E || (ne(""), ue(H.filter((t, n) => n !== e)));
	}, Z = () => {
		T || E || P.current?.click();
	}, Q = {
		onDragEnter: (e) => {
			e.preventDefault(), e.stopPropagation(), !T && !E && R(!0);
		},
		onDragOver: (e) => {
			e.preventDefault(), e.stopPropagation(), T || E || I || R(!0);
		},
		onDragLeave: (e) => {
			e.preventDefault(), e.stopPropagation(), e.currentTarget.contains(e.relatedTarget) || R(!1);
		},
		onDrop: (e) => {
			e.preventDefault(), e.stopPropagation(), R(!1), !T && !E && e.dataTransfer.files?.length && de(e.dataTransfer.files);
		}
	}, fe = S || z, $ = Y("border transition-all duration-150", a === "dashed" && "border-dashed", a === "soft" ? "bg-surface-subtle" : "bg-white", T ? "bg-surface-muted border-line-input opacity-60 cursor-not-allowed" : fe ? "border-danger bg-danger-soft/25" : C ? "border-success" : I ? "border-primary bg-primary-soft/50 ring-2 ring-primary/15" : "border-line-input hover:border-primary/70 hover:bg-surface-subtle/60 cursor-pointer"), pe = {
		sm: {
			pad: "px-3 py-4",
			icon: 20,
			title: "text-[length:var(--font-size-sm)]",
			sub: "text-[length:var(--font-size-xs)]"
		},
		md: {
			pad: "px-4 py-6",
			icon: 24,
			title: "text-[length:var(--font-size-base)]",
			sub: "text-[length:var(--font-size-sm)]"
		},
		lg: {
			pad: "px-6 py-9",
			icon: 28,
			title: "text-[length:var(--font-size-md)]",
			sub: "text-[length:var(--font-size-base)]"
		}
	}[c], me = {
		sm: "w-16 h-16",
		md: "w-24 h-24",
		lg: "w-32 h-32"
	}[c], he = {
		sm: "w-16 h-16",
		md: "w-22 h-22",
		lg: "w-28 h-28"
	}[c], ge = {
		sm: "h-6 text-[length:var(--font-size-sm)]",
		md: "h-[30px] text-[length:var(--font-size-base)]",
		lg: "h-10 text-[length:var(--font-size-md)]"
	}[c], _e = () => !k || H.length === 0 || i === "avatar" || i === "card" ? null : /* @__PURE__ */ W("div", {
		className: "mt-2 flex flex-col gap-1.5",
		children: H.map((e, t) => {
			let n = J.get(e), r = sn(e);
			return /* @__PURE__ */ G("div", {
				className: "flex items-center justify-between gap-2.5 rounded border border-line bg-white px-2.5 py-1.5 shadow-xs",
				children: [/* @__PURE__ */ G("div", {
					className: "flex min-w-0 items-center gap-2.5",
					children: [n ? /* @__PURE__ */ W("button", {
						type: "button",
						onClick: () => se({
							file: e,
							url: n
						}),
						className: "h-8 w-8 shrink-0 overflow-hidden rounded border border-line-subtle bg-surface-subtle cursor-pointer",
						title: "Preview image",
						children: /* @__PURE__ */ W("img", {
							src: n,
							alt: e.name,
							className: "h-full w-full object-cover"
						})
					}) : /* @__PURE__ */ W("div", {
						className: "flex h-8 w-8 shrink-0 items-center justify-center rounded bg-primary-soft text-primary",
						children: /* @__PURE__ */ W(r, { size: 16 })
					}), /* @__PURE__ */ G("div", {
						className: "flex min-w-0 flex-col",
						children: [/* @__PURE__ */ W("span", {
							className: "truncate text-[length:var(--font-size-base)] font-medium text-ink",
							children: e.name
						}), /* @__PURE__ */ W("span", {
							className: "text-[length:var(--font-size-xs)] text-ink-muted font-numeric",
							children: rn(e.size)
						})]
					})]
				}), /* @__PURE__ */ G("div", {
					className: "flex shrink-0 items-center gap-1",
					children: [n && /* @__PURE__ */ W("button", {
						type: "button",
						onClick: () => se({
							file: e,
							url: n
						}),
						className: "rounded p-1 text-ink-muted transition-colors hover:bg-surface-muted hover:text-primary cursor-pointer",
						title: "Preview",
						children: /* @__PURE__ */ W(w, { size: 14 })
					}), !T && !E && /* @__PURE__ */ W("button", {
						type: "button",
						onClick: () => X(t),
						className: "rounded p-1 text-ink-light transition-colors hover:bg-danger-soft hover:text-danger cursor-pointer",
						title: "Remove",
						children: /* @__PURE__ */ W(oe, { size: 14 })
					})]
				})]
			}, `${e.name}-${e.size}-${t}`);
		})
	}), ve = () => {
		if (!E) return null;
		let e = typeof D == "number" ? Math.min(100, Math.max(0, D)) : null;
		return /* @__PURE__ */ G("div", {
			className: "mt-2 flex flex-col gap-1",
			children: [/* @__PURE__ */ G("div", {
				className: "flex items-center justify-between text-[length:var(--font-size-xs)] text-ink-muted",
				children: [/* @__PURE__ */ W("span", { children: "Uploading..." }), e !== null && /* @__PURE__ */ G("span", {
					className: "font-semibold font-numeric",
					children: [e, "%"]
				})]
			}), /* @__PURE__ */ W("div", {
				className: "relative h-1.5 w-full overflow-hidden rounded-full bg-surface-active",
				children: e === null ? /* @__PURE__ */ W("div", { className: "absolute inset-y-0 w-2/5 animate-[progress-slide_1.2s_ease-in-out_infinite] rounded-full bg-primary" }) : /* @__PURE__ */ W("div", {
					className: "h-full bg-primary transition-all duration-150",
					style: { width: `${e}%` }
				})
			})]
		});
	}, ye = H[0], be = ye ? J.get(ye) : void 0;
	return /* @__PURE__ */ G("div", {
		className: Y("relative flex flex-col", M),
		children: [
			e && /* @__PURE__ */ G("label", {
				htmlFor: N,
				className: "mb-1 block text-[length:var(--font-size-base)] font-semibold text-ink",
				children: [
					e,
					" ",
					t && /* @__PURE__ */ W("span", {
						className: "text-danger",
						children: "*"
					})
				]
			}),
			/* @__PURE__ */ W("input", {
				id: N,
				ref: P,
				type: "file",
				accept: le,
				multiple: p,
				disabled: T || E,
				className: "hidden",
				onChange: (e) => {
					e.target.files && de(e.target.files), e.target.value = "";
				}
			}),
			i === "dropzone" && /* @__PURE__ */ G("div", {
				role: "button",
				tabIndex: T ? -1 : 0,
				onClick: Z,
				onKeyDown: (e) => {
					(e.key === "Enter" || e.key === " ") && (e.preventDefault(), Z());
				},
				...Q,
				className: Y("relative flex flex-col items-center justify-center rounded text-center select-none focus:outline-none focus:ring-2 focus:ring-primary/20", $, pe.pad),
				children: [
					/* @__PURE__ */ W(V, {
						size: pe.icon,
						strokeWidth: 1.8,
						className: Y("mb-2 transition-colors", I ? "text-primary" : "text-ink-muted")
					}),
					/* @__PURE__ */ W("span", {
						className: Y("font-medium text-ink", pe.title),
						children: K
					}),
					q && /* @__PURE__ */ W("span", {
						className: Y("mt-0.5 text-ink-light", pe.sub),
						children: q
					}),
					A && !T && /* @__PURE__ */ W("div", {
						className: "mt-3",
						onClick: (e) => e.stopPropagation(),
						children: /* @__PURE__ */ W(Lt, {
							type: "button",
							size: "xs",
							variant: "secondary",
							icon: h,
							onClick: () => ie(!0),
							children: "Take Photo"
						})
					})
				]
			}),
			i === "compact" && /* @__PURE__ */ G("div", {
				role: "button",
				tabIndex: T ? -1 : 0,
				onClick: Z,
				onKeyDown: (e) => {
					(e.key === "Enter" || e.key === " ") && (e.preventDefault(), Z());
				},
				...Q,
				className: Y("flex items-center justify-between gap-3 rounded px-3 py-2.5 select-none focus:outline-none focus:ring-2 focus:ring-primary/20", $),
				children: [/* @__PURE__ */ G("div", {
					className: "flex min-w-0 items-center gap-2.5",
					children: [/* @__PURE__ */ W("div", {
						className: "flex h-8 w-8 shrink-0 items-center justify-center rounded bg-primary-soft text-primary",
						children: /* @__PURE__ */ W(V, { size: 16 })
					}), /* @__PURE__ */ G("div", {
						className: "flex min-w-0 flex-col",
						children: [/* @__PURE__ */ W("span", {
							className: "truncate text-[length:var(--font-size-base)] font-medium text-ink",
							children: K
						}), q && /* @__PURE__ */ W("span", {
							className: "truncate text-[length:var(--font-size-xs)] text-ink-light",
							children: q
						})]
					})]
				}), /* @__PURE__ */ G("div", {
					className: "flex shrink-0 items-center gap-1.5",
					onClick: (e) => e.stopPropagation(),
					children: [A && !T && /* @__PURE__ */ W(Lt, {
						type: "button",
						size: "sm",
						variant: "secondary",
						icon: h,
						onClick: () => ie(!0)
					}), /* @__PURE__ */ W(Lt, {
						type: "button",
						size: "sm",
						appearance: "soft",
						onClick: Z,
						disabled: T || E,
						children: "Browse"
					})]
				})]
			}),
			i === "input" && /* @__PURE__ */ G("div", {
				className: "flex w-full items-center gap-1.5",
				children: [/* @__PURE__ */ G("div", {
					role: "button",
					tabIndex: T ? -1 : 0,
					onClick: Z,
					onKeyDown: (e) => {
						(e.key === "Enter" || e.key === " ") && (e.preventDefault(), Z());
					},
					...Q,
					className: Y("flex flex-1 min-w-0 items-center justify-between overflow-hidden rounded border transition-all select-none focus:outline-none focus:ring-2 focus:ring-primary/20", ge, T ? "bg-surface-muted border-line-input text-ink-secondary cursor-not-allowed" : fe ? "bg-white border-danger cursor-pointer" : I ? "bg-primary-soft/40 border-primary cursor-pointer" : "bg-white border-line-input hover:border-line-input-hover cursor-pointer"),
					children: [/* @__PURE__ */ W("span", {
						className: Y("truncate px-3", H.length > 0 ? "text-ink" : "text-ink-light"),
						children: H.length === 0 ? b : H.length === 1 ? H[0].name : `${H.length} files selected`
					}), /* @__PURE__ */ G("span", {
						className: "flex h-full shrink-0 items-center gap-1.5 border-l border-line-input bg-surface-muted px-2.5 font-medium text-ink-secondary",
						children: [/* @__PURE__ */ W(V, {
							size: c === "sm" ? 12 : c === "lg" ? 16 : 14,
							className: "shrink-0"
						}), "Browse"]
					})]
				}), A && !T && /* @__PURE__ */ W(Lt, {
					type: "button",
					size: c === "lg" ? "lg" : c === "sm" ? "sm" : "md",
					variant: "secondary",
					icon: h,
					onClick: () => ie(!0)
				})]
			}),
			i === "button" && /* @__PURE__ */ G("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ W(Lt, {
					type: "button",
					size: c === "lg" ? "lg" : c === "sm" ? "sm" : "md",
					variant: "secondary",
					icon: V,
					pill: O,
					disabled: T || E,
					loading: E,
					onClick: Z,
					children: y
				}), A && !T && /* @__PURE__ */ W(Lt, {
					type: "button",
					size: c === "lg" ? "lg" : c === "sm" ? "sm" : "md",
					variant: "primary",
					appearance: "soft",
					icon: h,
					pill: O,
					disabled: E,
					onClick: () => ie(!0),
					children: "Camera"
				})]
			}),
			i === "avatar" && /* @__PURE__ */ G("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ W("div", {
					role: "button",
					tabIndex: T ? -1 : 0,
					onClick: Z,
					onKeyDown: (e) => {
						(e.key === "Enter" || e.key === " ") && (e.preventDefault(), Z());
					},
					...Q,
					className: Y("group relative flex shrink-0 items-center justify-center overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-primary/20", me, O ? "rounded-full" : "rounded", $),
					children: be ? /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("img", {
						src: be,
						alt: ye.name,
						className: "h-full w-full object-cover"
					}), !T && /* @__PURE__ */ W("div", {
						className: "absolute inset-0 flex items-center justify-center bg-surface-dark/50 text-[length:var(--font-size-xs)] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100",
						children: "Change"
					})] }) : /* @__PURE__ */ G("div", {
						className: "flex flex-col items-center gap-1 p-2 text-center text-ink-muted",
						children: [/* @__PURE__ */ W(j, { size: c === "sm" ? 18 : 22 }), c !== "sm" && /* @__PURE__ */ W("span", {
							className: "text-[length:var(--font-size-2xs)] font-medium",
							children: "Upload"
						})]
					})
				}), /* @__PURE__ */ G("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ G("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ W(Lt, {
								type: "button",
								size: "sm",
								variant: "secondary",
								icon: V,
								onClick: Z,
								disabled: T || E,
								children: ye ? "Change Photo" : "Choose Photo"
							}),
							A && !T && /* @__PURE__ */ W(Lt, {
								type: "button",
								size: "sm",
								appearance: "soft",
								icon: h,
								onClick: () => ie(!0),
								disabled: E,
								children: "Camera"
							}),
							ye && !T && !E && /* @__PURE__ */ W(Lt, {
								type: "button",
								size: "sm",
								variant: "danger",
								appearance: "text",
								icon: ae,
								onClick: () => X(0),
								children: "Remove"
							})
						]
					}), /* @__PURE__ */ W("span", {
						className: "text-[length:var(--font-size-xs)] text-ink-light",
						children: q
					})]
				})]
			}),
			i === "card" && /* @__PURE__ */ G("div", {
				className: "flex flex-wrap items-center gap-2.5",
				...Q,
				children: [
					H.map((e, t) => {
						let n = J.get(e), r = sn(e);
						return /* @__PURE__ */ G("div", {
							className: Y("group relative overflow-hidden rounded border border-line bg-surface-subtle shadow-xs", he),
							children: [n ? /* @__PURE__ */ W("img", {
								src: n,
								alt: e.name,
								className: "h-full w-full object-cover"
							}) : /* @__PURE__ */ G("div", {
								className: "flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center",
								children: [/* @__PURE__ */ W(r, {
									size: 20,
									className: "text-primary"
								}), /* @__PURE__ */ W("span", {
									className: "w-full truncate text-[length:var(--font-size-2xs)] text-ink-muted",
									children: e.name
								})]
							}), /* @__PURE__ */ G("div", {
								className: "absolute inset-0 flex items-center justify-center gap-1.5 bg-surface-dark/55 opacity-0 transition-opacity group-hover:opacity-100",
								children: [n && /* @__PURE__ */ W("button", {
									type: "button",
									onClick: () => se({
										file: e,
										url: n
									}),
									className: "rounded bg-white/90 p-1.5 text-ink hover:bg-white cursor-pointer",
									title: "Preview",
									children: /* @__PURE__ */ W(w, { size: 13 })
								}), !T && !E && /* @__PURE__ */ W("button", {
									type: "button",
									onClick: () => X(t),
									className: "rounded bg-white/90 p-1.5 text-danger hover:bg-white cursor-pointer",
									title: "Remove",
									children: /* @__PURE__ */ W(ae, { size: 13 })
								})]
							})]
						}, `${e.name}-${e.size}-${t}`);
					}),
					(!m || H.length < m) && (p || H.length === 0) && /* @__PURE__ */ G("button", {
						type: "button",
						onClick: Z,
						disabled: T || E,
						className: Y("flex flex-col items-center justify-center gap-1 rounded select-none focus:outline-none focus:ring-2 focus:ring-primary/20", he, $),
						children: [/* @__PURE__ */ W(L, {
							size: 18,
							className: "text-ink-muted"
						}), /* @__PURE__ */ W("span", {
							className: "text-[length:var(--font-size-xs)] font-medium text-ink-muted",
							children: "Add Photo"
						})]
					}),
					A && !T && (!m || H.length < m) && /* @__PURE__ */ G("button", {
						type: "button",
						onClick: () => ie(!0),
						disabled: E,
						className: Y("flex flex-col items-center justify-center gap-1 rounded border border-dashed border-primary-border bg-primary-soft/50 text-primary transition-colors hover:bg-primary-soft cursor-pointer", he),
						children: [/* @__PURE__ */ W(h, { size: 18 }), /* @__PURE__ */ W("span", {
							className: "text-[length:var(--font-size-xs)] font-medium",
							children: "Camera"
						})]
					})
				]
			}),
			ve(),
			_e(),
			fe && /* @__PURE__ */ W("span", {
				className: "mt-1 text-[length:var(--font-size-xs)] text-danger",
				children: fe
			}),
			!fe && C && /* @__PURE__ */ W("span", {
				className: "mt-1 text-[length:var(--font-size-xs)] text-success-text",
				children: C
			}),
			!fe && !C && x && /* @__PURE__ */ W("span", {
				className: "mt-1 text-[length:var(--font-size-xs)] text-ink-muted",
				children: x
			}),
			A && /* @__PURE__ */ W(zt, {
				isOpen: re,
				onClose: () => ie(!1),
				title: ee,
				onCapture: (e) => {
					de([e]);
				}
			}),
			/* @__PURE__ */ W(nn, {
				isOpen: !!B,
				onClose: () => se(null),
				title: B?.file.name || "Image Preview",
				maxWidth: "max-w-lg",
				children: B && /* @__PURE__ */ G("div", {
					className: "flex flex-col items-center gap-2",
					children: [/* @__PURE__ */ W("img", {
						src: B.url,
						alt: B.file.name,
						className: "max-h-[60vh] w-auto rounded border border-line-subtle object-contain"
					}), /* @__PURE__ */ W("span", {
						className: "text-[length:var(--font-size-xs)] text-ink-muted font-numeric",
						children: rn(B.file.size)
					})]
				})
			})
		]
	});
}, ln = {
	xs: 12,
	sm: 16,
	md: 20,
	lg: 24,
	xl: 32
}, un = {
	xs: "w-5 h-5",
	sm: "w-7 h-7",
	md: "w-9 h-9",
	lg: "w-11 h-11",
	xl: "w-14 h-14"
}, dn = {
	primary: "text-primary",
	secondary: "text-ink-muted",
	success: "text-success",
	warning: "text-warning-border",
	danger: "text-danger",
	info: "text-info",
	dark: "text-ink",
	muted: "text-ink-light"
}, fn = ({ icon: e, color: t = "primary", appearance: n = "plain", shape: r = "square", size: i = "md", strokeWidth: a = 2, badge: o, spin: s = !1, title: c, className: l = "" }) => {
	let u = t === "muted" ? "secondary" : t, d = n === "plain", f = {
		plain: dn[t],
		soft: Z[u],
		solid: X[u],
		outline: Q[u]
	}[n];
	return /* @__PURE__ */ G("span", {
		title: c,
		className: Y("relative inline-flex shrink-0 items-center justify-center", f, !d && Y(un[i], "border", r === "circle" ? "rounded-full" : "rounded"), n === "soft" && "border-transparent", l),
		children: [/* @__PURE__ */ W(e, {
			size: ln[i],
			strokeWidth: a,
			className: Y(s && "animate-spin")
		}), o !== void 0 && o !== !1 && /* @__PURE__ */ W("span", {
			className: Y("absolute flex items-center justify-center rounded-full bg-danger font-bold text-white ring-2 ring-white", o === !0 ? "-top-0.5 -right-0.5 h-2 w-2" : "-top-1.5 -right-1.5 h-4 min-w-4 px-1 text-[length:var(--font-size-2xs)]"),
			children: o === !0 ? null : o
		})]
	});
}, pn = ({ options: e, value: t, onChange: n, label: r, className: i = "", placeholder: a = "Select items...", icon: s, required: c, disabled: l = !1, allowCustom: f = !1, limit: p = 20, asyncUrl: m, valueKey: h, labelKey: _ }) => {
	let [y, b] = d(!1), [x, S] = d(""), [C, w] = d(-1), T = u(null), E = u(null), { mounted: D, active: O } = ge(y), [k, A] = d([]), [ee, j] = d(!1), [M, N] = d({}), P = (e) => e == null ? null : typeof e == "string" || typeof e == "number" ? e : h && e[h] !== void 0 ? e[h] : e.value === void 0 ? e.id === void 0 ? null : e.id : e.value, F = (e) => {
		if (e == null) return "";
		if (typeof e == "string" || typeof e == "number") return String(e);
		if (_ && e[_] !== void 0) return String(e[_]);
		let t = e.label === void 0 ? e.partyName === void 0 ? e.empName === void 0 ? e.prdName === void 0 ? e.leadBusiness === void 0 ? e.lmdBusiness === void 0 ? e.mName === void 0 ? e.label : e.mName : e.lmdBusiness : e.leadBusiness : e.prdName : e.empName : e.partyName : e.label;
		return t ? String(t) : "";
	}, te = (e) => {
		if (e != null && typeof e != "string" && typeof e != "number") {
			if (e.description !== void 0) return e.description;
			if (e.partyCity !== void 0) return e.partyCity;
			if (e.callStatus !== void 0) return e.callStatus;
			if (e.prdDescription !== void 0) return e.prdDescription;
			if (e.lmdCity !== void 0) return [e.lmdCity, e.lmdState].filter(Boolean).join(", ");
		}
	}, I = async (e) => {
		if (m) try {
			let t = await Ye.get(m, { params: {
				search: e,
				limit: p
			} });
			A(Array.isArray(t.data) ? t.data : []);
		} catch (e) {
			console.error("Failed to fetch async options", e);
		}
	};
	o(() => {
		let e = (e) => {
			T.current && !T.current.contains(e.target) && b(!1);
		};
		return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, []), o(() => {
		w(-1);
	}, [x, y]), o(() => {
		if (!y || !m) return;
		if (x === "") {
			I("");
			return;
		}
		let e = setTimeout(() => {
			I(x);
		}, 300);
		return () => clearTimeout(e);
	}, [
		y,
		x,
		m
	]), o(() => {
		if (m && Array.isArray(t) && t.length > 0) {
			let n = k.length > 0 ? k : e || [], r = t.filter((e) => !n.find((t) => String(P(t)) === String(e)) && !M[String(e)]);
			r.length > 0 && (j(!0), Ye.get(m, { params: { id: r.join(",") } }).then((e) => {
				let t = Array.isArray(e.data) ? e.data : [], n = { ...M };
				t.forEach((e) => {
					n[String(P(e))] = F(e);
				}), N(n);
			}).catch((e) => {
				console.error("Failed to fetch initial multi labels", e);
			}).finally(() => {
				j(!1);
			}));
		}
	}, [t, m]);
	let R = m ? k : e || [], z = m ? R : R.filter((e) => F(e).toLowerCase().includes(x.toLowerCase())), ne = p && !m ? z.slice(0, p) : z, re = m ? z.length >= (p || 0) : z.length > (p || 0), ie = t.map((e) => {
		let t = R.find((t) => String(P(t)) === String(e));
		return t ? {
			id: e,
			label: F(t)
		} : {
			id: e,
			label: M[String(e)] || String(e)
		};
	}), B = (e) => {
		let r = String(e), i = t.some((e) => String(e) === r), a;
		a = i ? t.filter((e) => String(e) !== r) : [...t, e];
		let o = a.map((e) => R.find((t) => String(P(t)) === String(e)) || {
			id: e,
			label: M[String(e)] || String(e)
		});
		n(a, o), S(""), setTimeout(() => E.current?.focus(), 0);
	}, ae = (e) => {
		let r = String(e), i = t.filter((e) => String(e) !== r);
		n(i, i.map((e) => R.find((t) => String(P(t)) === String(e)) || {
			id: e,
			label: M[String(e)] || String(e)
		})), setTimeout(() => E.current?.focus(), 0);
	};
	return /* @__PURE__ */ G("div", {
		className: `relative ${i} ${y ? "z-[1000]" : "z-0"}`,
		ref: T,
		onBlur: (e) => {
			T.current && !T.current.contains(e.relatedTarget) && b(!1);
		},
		children: [
			r && /* @__PURE__ */ G("label", {
				className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
				children: [
					r,
					" ",
					c && /* @__PURE__ */ W("span", {
						className: "text-danger",
						children: "*"
					})
				]
			}),
			/* @__PURE__ */ G("div", {
				className: `relative w-full min-h-[30px] border rounded transition-all focus-within:ring-2 focus-within:ring-primary/15 focus-within:border-primary ${l ? "bg-surface-muted border-line-input cursor-not-allowed" : "bg-white border-line-input hover:border-line-input-hover"} ${s ? "pl-[31px]" : "pl-3"} pr-[6px] py-[3px] flex flex-wrap gap-1.5 items-center cursor-text`,
				onClick: () => E.current?.focus(),
				children: [
					s && /* @__PURE__ */ W("div", {
						className: "absolute left-[6px] top-[6px] text-ink-light pointer-events-none flex items-center",
						children: /* @__PURE__ */ W(s, {
							size: 16,
							strokeWidth: 2
						})
					}),
					ie.map((e) => /* @__PURE__ */ G("span", {
						className: "inline-flex items-center gap-1 px-1.5 py-px bg-primary-soft text-primary rounded text-[length:var(--font-size-sm)] font-medium border border-primary/20 animate-chip-in",
						children: [e.label, !l && /* @__PURE__ */ W("button", {
							type: "button",
							onClick: (t) => {
								t.stopPropagation(), ae(e.id);
							},
							className: "ml-1 hover:bg-primary/20 rounded",
							children: /* @__PURE__ */ W(oe, { size: 12 })
						})]
					}, e.id)),
					/* @__PURE__ */ W("input", {
						ref: E,
						type: "text",
						disabled: l,
						className: "flex-1 min-w-[60px] bg-transparent border-none text-[length:var(--font-size-base)] text-ink focus:outline-none p-0 h-5 placeholder:text-ink-light",
						placeholder: t.length === 0 ? a : "",
						value: x,
						onChange: (e) => {
							S(e.target.value), b(!0);
						},
						onFocus: () => b(!0),
						onKeyDown: (e) => {
							if (e.key === "ArrowDown") e.preventDefault(), y || b(!0), w((e) => e < ne.length - 1 ? e + 1 : e);
							else if (e.key === "ArrowUp") e.preventDefault(), w((e) => e > 0 ? e - 1 : e);
							else if (e.key === "Enter") {
								if (y && C >= 0 && C < ne.length) {
									e.preventDefault();
									let t = ne[C];
									B(P(t));
								} else {
									let r = x.trim().replace(/,$/, "");
									if (r) {
										e.preventDefault();
										let i = R.find((e) => F(e).toLowerCase() === r.toLowerCase());
										if (i) {
											let e = P(i);
											t.includes(e) || B(e), S("");
										} else if (z.length > 0) {
											let e = z[0], n = P(e);
											t.includes(n) || B(n), S("");
										} else f && (t.includes(r) || n([...t, r]), S(""));
										setTimeout(() => E.current?.focus(), 0);
									}
								}
							} else e.key === "Escape" ? b(!1) : e.key === "Backspace" && !x && t.length > 0 && ae(t[t.length - 1]);
						}
					}),
					/* @__PURE__ */ W(v, {
						className: `ml-auto shrink-0 text-ink-muted transition-transform duration-150 cursor-pointer ${y ? "rotate-180" : ""}`,
						size: 16,
						onClick: (e) => {
							e.stopPropagation(), b(!y);
						}
					})
				]
			}),
			D && !l && /* @__PURE__ */ W("div", {
				className: `absolute top-full left-0 mt-1 w-full bg-white border border-line rounded-dropdown shadow-sm z-[1001] overflow-hidden origin-top transition-all duration-150 ease-out transform ${O ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-1 pointer-events-none"}`,
				children: /* @__PURE__ */ G("div", {
					className: "max-h-60 overflow-y-auto py-1",
					children: [x.trim() && f && !R.some((e) => F(e).toLowerCase() === x.trim().toLowerCase()) && /* @__PURE__ */ G("button", {
						type: "button",
						onClick: () => {
							let e = x.trim();
							t.includes(e) || n([...t, e]), S(""), setTimeout(() => E.current?.focus(), 0);
						},
						className: "w-full flex items-center gap-2 p-2.5 text-[length:var(--font-size-base)] text-primary hover:bg-surface-subtle transition-colors text-left border-b border-line mb-1",
						children: [/* @__PURE__ */ W(L, { size: 14 }), /* @__PURE__ */ G("span", { children: ["Add custom: ", /* @__PURE__ */ G("span", {
							className: "font-bold",
							children: [
								"\"",
								x,
								"\""
							]
						})] })]
					}), ne.length > 0 ? /* @__PURE__ */ G(U, { children: [ne.map((e, n) => {
						let r = P(e), i = F(e), a = t.some((e) => String(e) === String(r));
						return /* @__PURE__ */ G("button", {
							type: "button",
							tabIndex: -1,
							onClick: () => B(r),
							className: `group w-full flex items-center gap-2 p-2 text-[length:var(--font-size-base)] font-medium text-left transition-colors border-b border-line/70 last:border-b-0 ${a ? "bg-surface-subtle text-primary" : "text-ink"} ${n === C ? "bg-surface-page" : a ? "" : "hover:bg-surface-page"}`,
							children: [/* @__PURE__ */ W("div", {
								className: `w-4 h-4 border rounded-checkbox flex items-center justify-center shrink-0 transition-all duration-150 ${a ? "bg-primary text-white border-primary shadow-sm" : "bg-white border-line-input group-hover:border-primary"}`,
								children: a && /* @__PURE__ */ W(g, {
									size: 12,
									strokeWidth: 4
								})
							}), /* @__PURE__ */ G("div", {
								className: "flex flex-col min-w-0",
								children: [/* @__PURE__ */ W("span", {
									className: "break-words leading-tight",
									children: i
								}), te(e) && /* @__PURE__ */ W("span", {
									className: "text-[length:var(--font-size-sm)] text-ink-muted font-normal truncate opacity-80 leading-tight mt-0.5",
									children: te(e)
								})]
							})]
						}, r);
					}), re && /* @__PURE__ */ W("div", {
						className: "px-3 py-1.5 text-center text-[length:var(--font-size-xs)] text-ink-muted bg-surface-subtle border-t border-line font-medium sticky bottom-0",
						children: "Search for more options..."
					})] }) : /* @__PURE__ */ W("div", {
						className: "px-3 py-2 text-[length:var(--font-size-base)] text-ink-muted italic",
						children: "No results found"
					})]
				})
			})
		]
	});
}, mn = {
	primary: "var(--color-primary)",
	secondary: "var(--color-secondary)",
	success: "var(--color-success)",
	warning: "var(--color-warning)",
	danger: "var(--color-danger)",
	info: "var(--color-info)",
	dark: "var(--color-surface-dark)"
}, hn = {
	xs: "h-1",
	sm: "h-1.5",
	md: "h-2.5",
	lg: "h-4"
}, gn = {
	backgroundImage: "linear-gradient(45deg, rgba(255,255,255,.25) 25%, transparent 25%, transparent 50%, rgba(255,255,255,.25) 50%, rgba(255,255,255,.25) 75%, transparent 75%, transparent)",
	backgroundSize: "16px 16px"
}, _n = ({ value: e = 0, max: t = 100, color: n = "primary", size: r = "md", label: i, showValue: a = "none", striped: o = !1, animated: s = !1, indeterminate: c = !1, pill: l = !0, segments: u, className: d = "" }) => {
	let f = Math.round(Math.min(t, Math.max(0, e)) / t * 100), p = l ? "rounded-full" : "rounded-[var(--radius-xs)]", m = `${f}%`;
	return /* @__PURE__ */ G("div", {
		className: Y("flex w-full flex-col gap-1", d),
		children: [(i || a === "above") && /* @__PURE__ */ G("div", {
			className: "flex items-center justify-between text-[length:var(--font-size-sm)]",
			children: [/* @__PURE__ */ W("span", {
				className: "font-medium text-ink",
				children: i
			}), a === "above" && !c && /* @__PURE__ */ W("span", {
				className: "font-semibold text-ink-muted tabular-nums",
				children: m
			})]
		}), /* @__PURE__ */ G("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ W("div", {
				role: "progressbar",
				"aria-valuenow": c ? void 0 : f,
				"aria-valuemin": 0,
				"aria-valuemax": 100,
				className: Y("relative flex-1 overflow-hidden bg-surface-active", hn[a === "inside" ? "lg" : r], p),
				children: u ? /* @__PURE__ */ W("div", {
					className: "flex h-full",
					children: u.map((e, n) => /* @__PURE__ */ W("div", {
						title: e.label,
						className: Y("h-full transition-[width] duration-150 ease-out", $[e.color]),
						style: { width: `${e.value / t * 100}%` }
					}, n))
				}) : /* @__PURE__ */ W("div", {
					className: Y("flex h-full items-center justify-center transition-[width] duration-150 ease-out", $[n], p, s && "animate-[progress-stripes_1s_linear_infinite]", c && "absolute w-2/5 animate-[progress-slide_1.2s_ease-in-out_infinite]"),
					style: {
						...c ? {} : { width: `${f}%` },
						...o || s ? gn : {}
					},
					children: a === "inside" && f >= 10 && /* @__PURE__ */ W("span", {
						className: Y("text-[length:var(--font-size-2xs)] font-bold", n === "warning" ? "text-warning-on-solid" : "text-white"),
						children: m
					})
				})
			}), a === "right" && !c && /* @__PURE__ */ W("span", {
				className: "w-9 shrink-0 text-right text-[length:var(--font-size-sm)] font-semibold text-ink-muted tabular-nums",
				children: m
			})]
		})]
	});
}, vn = ({ value: e = 0, max: t = 100, color: n = "primary", size: r = 64, thickness: i = 6, showValue: a = !0, label: o, indeterminate: s = !1 }) => {
	let c = Math.round(Math.min(t, Math.max(0, e)) / t * 100), l = (r - i) / 2, u = 2 * Math.PI * l;
	return /* @__PURE__ */ G("div", {
		className: "relative inline-flex items-center justify-center",
		style: {
			width: r,
			height: r
		},
		children: [/* @__PURE__ */ G("svg", {
			width: r,
			height: r,
			className: Y("-rotate-90", s && "animate-spin"),
			children: [/* @__PURE__ */ W("circle", {
				cx: r / 2,
				cy: r / 2,
				r: l,
				fill: "none",
				stroke: "var(--color-surface-active)",
				strokeWidth: i
			}), /* @__PURE__ */ W("circle", {
				cx: r / 2,
				cy: r / 2,
				r: l,
				fill: "none",
				stroke: mn[n],
				strokeWidth: i,
				strokeLinecap: "round",
				strokeDasharray: u,
				strokeDashoffset: s ? u * .7 : u * (1 - c / 100),
				className: "transition-[stroke-dashoffset] duration-150 ease-out"
			})]
		}), a && !s && /* @__PURE__ */ G("span", {
			className: "absolute flex flex-col items-center leading-tight",
			children: [/* @__PURE__ */ G("span", {
				className: "font-bold text-ink tabular-nums",
				style: { fontSize: Math.max(10, r / 4.5) },
				children: [c, "%"]
			}), o && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-2xs)] text-ink-muted",
				children: o
			})]
		})]
	});
};
// src/components/ui/SegmentedControl.tsx
function yn({ options: e, value: t, onChange: n, label: r, required: i, className: a = "", color: o = "primary", appearance: s = "solid", size: c = "md", pill: l = !1, disabled: u = !1 }) {
	let d = {
		sm: "h-7 text-[length:var(--font-size-sm)]",
		md: "h-[30px] text-[length:var(--font-size-base)]",
		lg: "h-10 text-[length:var(--font-size-md)]"
	}, f = s === "soft" ? Z[o] : X[o];
	return /* @__PURE__ */ G("div", {
		className: `flex flex-col ${a}`,
		children: [r && /* @__PURE__ */ G("label", {
			className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
			children: [
				r,
				" ",
				i && /* @__PURE__ */ W("span", {
					className: "text-danger",
					children: "*"
				})
			]
		}), /* @__PURE__ */ W("div", {
			className: `flex ${l ? "rounded-full" : "rounded"} border border-line-input overflow-hidden bg-white ${d[c]} divide-x divide-line ${u ? "opacity-50" : ""}`,
			children: e.map((e) => {
				let r = e.icon, i = t === e.value;
				return /* @__PURE__ */ G("button", {
					type: "button",
					disabled: u,
					onClick: () => n(e.value),
					className: `flex-1 h-full px-2 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed select-none whitespace-nowrap ${i ? `${f} font-semibold` : "bg-white text-ink-muted hover:text-ink hover:bg-surface-subtle"}`,
					children: [r && /* @__PURE__ */ W(r, { size: 14 }), /* @__PURE__ */ W("span", { children: e.label })]
				}, String(e.value));
			})
		})]
	});
}
// src/components/ui/Skeleton.tsx
var bn = ({ className: e = "", ...t }) => /* @__PURE__ */ W("div", {
	className: `bg-surface-skeleton animate-pulse rounded ${e}`,
	...t
}), xn = ({ count: e = 5 }) => /* @__PURE__ */ W("div", {
	className: "divide-y divide-line",
	children: Array.from({ length: e }).map((e, t) => /* @__PURE__ */ G("div", {
		className: "px-3 py-2.5 bg-white flex items-stretch gap-2.5",
		children: [/* @__PURE__ */ W(bn, { className: "w-1 rounded-full shrink-0 my-0.5" }), /* @__PURE__ */ G("div", {
			className: "flex-1 min-w-0 flex items-start justify-between gap-2",
			children: [/* @__PURE__ */ G("div", {
				className: "min-w-0 flex-1 space-y-1.5",
				children: [/* @__PURE__ */ W(bn, { className: "h-4 w-2/5" }), /* @__PURE__ */ W(bn, { className: "h-3 w-1/4" })]
			}), /* @__PURE__ */ G("div", {
				className: "shrink-0 flex items-center gap-2",
				children: [/* @__PURE__ */ W(bn, { className: "h-5 w-16 rounded" }), /* @__PURE__ */ W(bn, { className: "w-7 h-7 rounded" })]
			})]
		})]
	}, t))
}), Sn = ({ count: e = 3 }) => /* @__PURE__ */ W("div", {
	className: "space-y-3 p-3",
	children: Array.from({ length: e }).map((e, t) => /* @__PURE__ */ G("div", {
		className: "p-4 bg-white border border-line rounded space-y-3",
		children: [
			/* @__PURE__ */ G("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ W(bn, { className: "h-4 w-1/3" }), /* @__PURE__ */ W(bn, { className: "h-4 w-16 rounded" })]
			}),
			/* @__PURE__ */ W(bn, { className: "h-3 w-full" }),
			/* @__PURE__ */ W(bn, { className: "h-3 w-2/3" })
		]
	}, t))
}), Cn = () => /* @__PURE__ */ G("div", {
	className: "p-4 space-y-4 bg-white",
	children: [/* @__PURE__ */ G("div", {
		className: "flex items-center gap-3 pb-3 border-b border-line",
		children: [/* @__PURE__ */ W(bn, { className: "w-12 h-12 rounded-full shrink-0" }), /* @__PURE__ */ G("div", {
			className: "space-y-2 flex-1",
			children: [/* @__PURE__ */ W(bn, { className: "h-5 w-1/2" }), /* @__PURE__ */ W(bn, { className: "h-3 w-1/3" })]
		})]
	}), /* @__PURE__ */ G("div", {
		className: "space-y-3 pt-2",
		children: [
			/* @__PURE__ */ W(bn, { className: "h-4 w-1/4" }),
			/* @__PURE__ */ W(bn, { className: "h-10 w-full rounded" }),
			/* @__PURE__ */ W(bn, { className: "h-10 w-full rounded" }),
			/* @__PURE__ */ W(bn, { className: "h-10 w-full rounded" })
		]
	})]
}), wn = {
	xs: 12,
	sm: 16,
	md: 24,
	lg: 32,
	xl: 48
}, Tn = {
	primary: "text-primary",
	secondary: "text-ink-muted",
	success: "text-success",
	warning: "text-warning-border",
	danger: "text-danger",
	info: "text-info",
	dark: "text-ink",
	white: "text-white"
}, En = ({ variant: e = "ring", color: t = "primary", size: n = "md", label: r, labelPosition: i = "right", className: a = "" }) => {
	let o = wn[n], s = t === "white" ? "bg-white" : $[t], c = {
		width: o,
		height: o
	}, l = Math.max(3, Math.round(o / 4)), u = {
		ring: /* @__PURE__ */ W("span", {
			className: "animate-spin rounded-full border-current border-t-transparent",
			style: {
				...c,
				borderWidth: Math.max(2, o / 10)
			}
		}),
		half: /* @__PURE__ */ W("span", {
			className: "animate-spin rounded-full",
			style: {
				...c,
				border: `${Math.max(2, o / 10)}px solid color-mix(in srgb, currentColor 20%, transparent)`,
				borderTopColor: "currentColor"
			}
		}),
		dots: /* @__PURE__ */ W("span", {
			className: "flex items-center",
			style: {
				gap: l / 2,
				height: o
			},
			children: [
				0,
				150,
				300
			].map((e) => /* @__PURE__ */ W("span", {
				className: Y("animate-bounce rounded-full", s),
				style: {
					width: l,
					height: l,
					animationDelay: `${e}ms`
				}
			}, e))
		}),
		pulse: /* @__PURE__ */ W("span", {
			className: Y("animate-pulse rounded-full", s),
			style: c
		}),
		bars: /* @__PURE__ */ W("span", {
			className: "flex items-end",
			style: {
				gap: Math.max(1, o / 12),
				height: o
			},
			children: [
				0,
				150,
				300,
				450
			].map((e) => /* @__PURE__ */ W("span", {
				className: Y("animate-[spinner-bar_0.9s_ease-in-out_infinite] rounded-sm", s),
				style: {
					width: Math.max(2, o / 6),
					height: "100%",
					animationDelay: `${e}ms`
				}
			}, e))
		}),
		grow: /* @__PURE__ */ W("span", {
			className: Y("animate-ping rounded-full opacity-75", s),
			style: c
		}),
		icon: /* @__PURE__ */ W(P, {
			size: o,
			className: "animate-spin"
		}),
		refresh: /* @__PURE__ */ W(R, {
			size: o,
			className: "animate-spin"
		})
	}[e];
	return /* @__PURE__ */ G("span", {
		role: "status",
		className: Y("inline-flex items-center gap-2", i === "bottom" && "flex-col", Tn[t], a),
		children: [/* @__PURE__ */ W("span", {
			className: "inline-flex items-center justify-center",
			style: {
				minWidth: o,
				minHeight: o
			},
			children: u
		}), r && /* @__PURE__ */ W("span", {
			className: "text-[length:var(--font-size-base)] font-medium text-ink-muted",
			children: r
		})]
	});
}, Dn = ({ checked: e, onChange: t, label: n, disabled: r, description: i, color: a = "primary", size: o = "md", labelPosition: s = "right" }) => {
	let c = {
		sm: {
			track: "w-5 h-3",
			knob: "w-2 h-2",
			on: "translate-x-2",
			label: "text-[length:var(--font-size-sm)]",
			description: "text-[length:var(--font-size-2xs)]"
		},
		md: {
			track: "w-7 h-4",
			knob: "w-3 h-3",
			on: "translate-x-3",
			label: "text-[length:var(--font-size-base)]",
			description: "text-[length:var(--font-size-xs)]"
		},
		lg: {
			track: "w-9 h-5",
			knob: "w-4 h-4",
			on: "translate-x-4",
			label: "text-[length:var(--font-size-base)]",
			description: "text-[length:var(--font-size-xs)]"
		}
	}[o];
	return /* @__PURE__ */ G("label", {
		className: `flex items-center gap-2 select-none ${s === "left" ? "flex-row-reverse justify-end" : ""} ${r ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`,
		children: [/* @__PURE__ */ G("div", {
			className: "relative",
			children: [
				/* @__PURE__ */ W("input", {
					type: "checkbox",
					className: "sr-only",
					checked: e,
					onChange: (e) => !r && t(e.target.checked)
				}),
				/* @__PURE__ */ W("div", { className: `${c.track} rounded-full transition-colors duration-150 ${e ? $[a] : "bg-switch-off"}` }),
				/* @__PURE__ */ W("div", { className: `absolute left-0.5 top-0.5 bg-white ${c.knob} rounded-full shadow-sm transition-transform duration-150 transform ${e ? c.on : "translate-x-0"}` })
			]
		}), n && /* @__PURE__ */ G("span", {
			className: "flex flex-col",
			children: [/* @__PURE__ */ W("span", {
				className: `${c.label} font-medium text-ink`,
				children: n
			}), i && /* @__PURE__ */ W("span", {
				className: `${c.description} text-ink-muted`,
				children: i
			})]
		})]
	});
}, On = ({ tabs: e, activeTab: t, onChange: n, className: r, fullWidth: i = !1, appearance: a = "underline" }) => /* @__PURE__ */ W("div", {
	className: Y("flex shrink-0 bg-white select-none", a !== "pills" && "border-b border-line", i ? "" : "gap-2 overflow-x-auto overflow-y-hidden custom-scrollbar-hide", r),
	children: e.map((e) => {
		let r = t === e.id, o = e.icon;
		return /* @__PURE__ */ G("button", {
			type: "button",
			disabled: e.disabled,
			onClick: () => n(e.id),
			className: Y("h-[30px] px-2.5 text-[length:var(--font-size-base)] font-medium transition-colors relative outline-none hover:bg-surface-page/40 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed", a === "pills" && "rounded", a === "pills" && r && "bg-primary-soft", a === "boxed" && "rounded-t border border-b-0 border-transparent", a === "boxed" && r && "border-line bg-surface-subtle", i ? "flex-1" : "flex-shrink-0", r ? "text-ink" : "text-ink-muted hover:text-ink", e.className),
			children: [/* @__PURE__ */ G("div", {
				className: Y("flex items-center gap-2", i && "justify-center"),
				children: [o && /* @__PURE__ */ W(o, {
					size: 16,
					className: Y(r ? "text-primary" : "text-ink-light")
				}), /* @__PURE__ */ W("span", {
					className: Y(r ? "text-primary" : "text-ink-light"),
					children: e.label
				})]
			}), r && a === "underline" && /* @__PURE__ */ W("div", { className: "absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-t animate-in slide-in-from-bottom-1 duration-150 ease-out" })]
		}, e.id);
	})
}), kn = ({ label: e, error: t, required: n, icon: r, appearance: i = "outline", success: a, hint: o, showCount: s = !1, resizable: c = !0, className: l = "", ...u }) => {
	let d = u.disabled || u.readOnly ? "bg-surface-muted text-ink-secondary cursor-not-allowed" : i === "filled" ? "bg-surface-muted text-ink" : "bg-white text-ink", f = `w-full ${i === "underline" ? "border-b" : "border rounded"} ${t ? "border-danger" : a ? "border-success" : i === "filled" ? "border-transparent" : "border-line-input hover:border-line-input-hover"} ${d} ${c ? "" : "resize-none"} text-[length:var(--font-size-base)] leading-5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus transition-all placeholder:text-ink-light py-1`, p = r ? "pl-[31px] pr-3" : "px-3", { value: m, ...h } = u, g = m === null ? "" : m;
	return /* @__PURE__ */ G("div", {
		className: "flex flex-col w-full",
		children: [
			e && /* @__PURE__ */ G("label", {
				className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
				children: [
					e,
					" ",
					n && /* @__PURE__ */ W("span", {
						className: "text-danger",
						children: "*"
					})
				]
			}),
			/* @__PURE__ */ G("div", {
				className: "relative w-full flex items-start",
				children: [r && /* @__PURE__ */ W("div", {
					className: "absolute left-[7px] top-[7px] text-ink-light pointer-events-none flex items-center",
					children: /* @__PURE__ */ W(r, {
						size: 16,
						strokeWidth: 2,
						className: "mr-[2px]"
					})
				}), /* @__PURE__ */ W("textarea", {
					className: `${f} ${p} ${l}`,
					...h,
					value: g
				})]
			}),
			t && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-danger mt-1",
				children: t
			}),
			!t && a && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-success-text mt-1",
				children: a
			}),
			!t && !a && o && /* @__PURE__ */ W("span", {
				className: "text-[length:var(--font-size-xs)] text-ink-muted mt-1",
				children: o
			}),
			s && /* @__PURE__ */ G("span", {
				className: "text-[length:var(--font-size-xs)] text-ink-muted mt-1 self-end",
				children: [String(m ?? "").length, u.maxLength ? ` / ${u.maxLength}` : ""]
			})
		]
	});
}, An = "var(--radius-toast-alert)", jn = {
	default: "secondary",
	success: "success",
	error: "danger",
	warning: "warning",
	info: "info",
	loading: "primary"
}, Mn = {
	default: null,
	success: _,
	error: se,
	warning: f,
	info: M,
	loading: P
}, Nn = {
	primary: "text-primary",
	secondary: "text-ink-muted",
	success: "text-success",
	warning: "text-warning-border",
	danger: "text-danger",
	info: "text-info",
	dark: "text-ink"
}, Pn = ({ toast: e, type: t = "default", title: n, description: r, appearance: i = "light", action: a, closable: o = !0, onClose: s, time: c }) => {
	let l = jn[t], u = Mn[t], d = i === "solid" || i === "dark", f = `transition-[opacity,translate,scale] duration-150 ease-out ${e.visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-1 scale-95"}`;
	if (i === "header") {
		let e = o && t !== "loading";
		return /* @__PURE__ */ G("div", {
			className: `w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden border border-line bg-white text-[length:var(--font-size-base)] shadow-sm ${f}`,
			style: { borderRadius: An },
			role: "status",
			children: [/* @__PURE__ */ G("div", {
				className: `flex items-center gap-2 border-b px-3 py-1.5 ${X[l]}`,
				children: [
					u && /* @__PURE__ */ W(u, {
						size: 16,
						className: `shrink-0 ${t === "loading" ? "animate-spin" : ""}`
					}),
					/* @__PURE__ */ W("span", {
						className: "min-w-0 flex-1 truncate font-semibold",
						children: n
					}),
					c && /* @__PURE__ */ W("span", {
						className: "shrink-0 text-[length:var(--font-size-xs)] opacity-85",
						children: c
					}),
					e && /* @__PURE__ */ W("button", {
						type: "button",
						onClick: s,
						title: "Close",
						className: "shrink-0 cursor-pointer rounded p-0.5 opacity-70 transition-opacity hover:opacity-100",
						children: /* @__PURE__ */ W(oe, { size: 14 })
					})
				]
			}), (r || a) && /* @__PURE__ */ G("div", {
				className: "flex flex-col gap-1 px-3 py-2.5 text-ink-muted",
				children: [r && /* @__PURE__ */ W("span", { children: r }), a && /* @__PURE__ */ W("button", {
					type: "button",
					onClick: a.onClick,
					className: "w-fit cursor-pointer text-[length:var(--font-size-sm)] font-semibold text-primary underline-offset-2 hover:underline",
					children: a.label
				})]
			})]
		});
	}
	let p = {
		light: "bg-white text-ink border-line",
		soft: Z[l],
		solid: X[l],
		accent: `bg-white text-ink border-line border-l-4 transition-colors ${fe[l]}`,
		dark: "bg-surface-dark text-white border-surface-dark"
	}[i];
	return /* @__PURE__ */ G("div", {
		className: `relative flex w-[340px] max-w-[calc(100vw-2rem)] items-start gap-2.5 overflow-hidden border px-3 py-2.5 text-[length:var(--font-size-base)] shadow-sm ${f} ${p}`,
		style: { borderRadius: An },
		role: "status",
		children: [
			u && /* @__PURE__ */ W(u, {
				size: 18,
				className: `mt-px shrink-0 ${d || i === "soft" ? "" : Nn[l]} ${t === "loading" ? "animate-spin" : ""}`
			}),
			/* @__PURE__ */ G("div", {
				className: "flex min-w-0 flex-1 flex-col gap-0.5",
				children: [
					/* @__PURE__ */ W("span", {
						className: "font-semibold leading-5",
						children: n
					}),
					r && /* @__PURE__ */ W("span", {
						className: `text-[length:var(--font-size-sm)] leading-4 ${d ? "opacity-85" : "text-ink-muted"}`,
						children: r
					}),
					a && /* @__PURE__ */ W("button", {
						type: "button",
						onClick: a.onClick,
						className: `mt-1 w-fit cursor-pointer text-[length:var(--font-size-sm)] font-semibold underline-offset-2 hover:underline ${d ? "" : "text-primary"}`,
						children: a.label
					})
				]
			}),
			o && t !== "loading" && /* @__PURE__ */ W("button", {
				type: "button",
				onClick: s,
				title: "Close",
				className: "shrink-0 cursor-pointer rounded p-0.5 opacity-60 transition-opacity hover:opacity-100",
				children: /* @__PURE__ */ W(oe, { size: 14 })
			})
		]
	});
}, Fn = () => /* @__PURE__ */ W(J, {
	position: "top-right",
	gutter: 8
}), In = ({ children: e, content: t, position: n = "top", className: r = "", tooltipClassName: i = "", style: a, color: s = "dark" }) => {
	let [c, l] = d(!1), [f, p] = d({
		top: 0,
		left: 0,
		width: 0,
		height: 0
	}), m = u(null), { mounted: h, active: g } = ge(c), _ = () => {
		if (m.current) {
			let e = m.current.getBoundingClientRect();
			p({
				top: e.top + window.scrollY,
				left: e.left + window.scrollX,
				width: e.width,
				height: e.height
			});
		}
	};
	o(() => (c && (_(), window.addEventListener("scroll", _, !0), window.addEventListener("resize", _)), () => {
		window.removeEventListener("scroll", _, !0), window.removeEventListener("resize", _);
	}), [c]);
	let v = () => {
		switch (n) {
			case "bottom": return {
				top: f.top + f.height + 8,
				left: f.left + f.width / 2,
				transform: "translateX(-50%)"
			};
			case "left": return {
				top: f.top + f.height / 2,
				left: f.left - 8,
				transform: "translate(-100%, -50%)"
			};
			case "right": return {
				top: f.top + f.height / 2,
				left: f.left + f.width + 8,
				transform: "translateY(-50%)"
			};
			default: return {
				top: f.top - 8,
				left: f.left + f.width / 2,
				transform: "translate(-50%, -100%)"
			};
		}
	}, y = {
		dark: "bg-surface-dark/95 text-white",
		light: "bg-white text-ink border border-line",
		primary: "bg-primary text-white",
		success: "bg-success text-white",
		danger: "bg-danger text-white"
	}, b = {
		dark: "bg-surface-dark/90",
		light: "bg-white",
		primary: "bg-primary",
		success: "bg-success",
		danger: "bg-danger"
	}, x = {
		top: "top-full left-1/2 -translate-x-1/2 -translate-y-1/2",
		bottom: "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2",
		left: "left-full top-1/2 -translate-x-1/2 -translate-y-1/2",
		right: "right-full top-1/2 translate-x-1/2 -translate-y-1/2"
	}, S = {
		top: {
			origin: "origin-bottom",
			from: "translate-y-1"
		},
		bottom: {
			origin: "origin-top",
			from: "-translate-y-1"
		},
		left: {
			origin: "origin-right",
			from: "translate-x-1"
		},
		right: {
			origin: "origin-left",
			from: "-translate-x-1"
		}
	};
	return /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("div", {
		ref: m,
		className: `inline-flex items-center ${r}`,
		style: a,
		onMouseEnter: () => {
			_(), l(!0);
		},
		onMouseLeave: () => l(!1),
		children: e
	}), h && K(/* @__PURE__ */ W("div", {
		className: "fixed z-[9999] pointer-events-none",
		style: v(),
		children: /* @__PURE__ */ G("div", {
			className: `relative px-2.5 py-[5px] text-[length:var(--font-size-tooltip)] font-medium ${y[s]} rounded shadow-sm whitespace-pre-line text-left backdrop-blur-sm transition-all duration-150 ease-out ${S[n].origin} ${g ? "opacity-100 scale-100 translate-x-0 translate-y-0" : `opacity-0 scale-95 ${S[n].from}`} ${i}`,
			children: [t, /* @__PURE__ */ W("div", { className: `absolute w-1.5 h-1.5 ${b[s]} rotate-45 ${x[n]}` })]
		})
	}), document.fullscreenElement || document.body)] });
}, Ln = {
	display: {
		tag: "h1",
		className: "text-[length:var(--font-size-display)] leading-[48px] font-bold tracking-tight"
	},
	h1: {
		tag: "h1",
		className: "text-[length:var(--font-size-h1)] leading-10 font-bold tracking-tight"
	},
	h2: {
		tag: "h2",
		className: "text-[length:var(--font-size-h2)] leading-[34px] font-bold"
	},
	h3: {
		tag: "h3",
		className: "text-[length:var(--font-size-h3)] leading-[30px] font-semibold"
	},
	h4: {
		tag: "h4",
		className: "text-[length:var(--font-size-h4)] leading-[26px] font-semibold"
	},
	h5: {
		tag: "h5",
		className: "text-[length:var(--font-size-lg)] leading-[22px] font-semibold"
	},
	h6: {
		tag: "h6",
		className: "text-[length:var(--font-size-base)] leading-5 font-semibold"
	},
	subtitle: {
		tag: "p",
		className: "text-[length:var(--font-size-lg)] leading-[22px] font-medium"
	},
	"body-lg": {
		tag: "p",
		className: "text-[length:var(--font-size-lg)] leading-6"
	},
	body: {
		tag: "p",
		className: "text-[length:var(--font-size-base)] leading-5"
	},
	"body-sm": {
		tag: "p",
		className: "text-[length:var(--font-size-sm)] leading-[18px]"
	},
	caption: {
		tag: "span",
		className: "text-[length:var(--font-size-xs)] leading-4"
	},
	overline: {
		tag: "span",
		className: "text-[length:var(--font-size-xs)] leading-4 font-semibold uppercase tracking-wider"
	},
	label: {
		tag: "label",
		className: "text-[length:var(--font-size-base)] leading-5 font-semibold"
	},
	code: {
		tag: "code",
		className: "rounded bg-surface-muted px-1 py-0.5 font-mono text-[length:var(--font-size-sm)] text-danger-text"
	},
	number: {
		tag: "span",
		className: "font-numeric text-[length:var(--font-size-base)] leading-5"
	}
}, Rn = {
	default: "text-ink",
	muted: "text-ink-muted",
	light: "text-ink-light",
	primary: "text-primary",
	secondary: "text-ink-secondary",
	success: "text-success-text",
	warning: "text-warning-text",
	danger: "text-danger",
	info: "text-info",
	white: "text-white"
}, zn = {
	light: "font-light",
	normal: "font-normal",
	medium: "font-medium",
	semibold: "font-semibold",
	bold: "font-bold",
	extrabold: "font-extrabold"
}, Bn = {
	left: "text-left",
	center: "text-center",
	right: "text-right",
	justify: "text-justify"
}, Vn = {
	2: "line-clamp-2",
	3: "line-clamp-3",
	4: "line-clamp-4"
}, Hn = ({ variant: e = "body", color: t, weight: n, align: r, transform: i, italic: a = !1, underline: o = !1, strike: s = !1, truncate: c = !1, lines: l, as: u, className: d, children: f, ...p }) => {
	let { tag: m, className: h } = Ln[e];
	return /* @__PURE__ */ W(u ?? m, {
		className: Y("m-0", h, e !== "code" && Rn[t ?? (e === "caption" || e === "overline" ? "muted" : "default")], e === "code" && t && Rn[t], n && zn[n], r && Bn[r], i, a && "italic", o && "underline underline-offset-2", s && "line-through", c && "truncate", l && Vn[l], d),
		...p,
		children: f
	});
}, Un = {
	danger: "bg-danger-soft text-danger",
	warning: "bg-warning-soft text-warning-text",
	primary: "bg-primary-soft text-primary"
}, Wn = ({ title: e = "Access Denied", description: t = "You do not have the necessary permissions to access this page. Please contact your administrator if you believe this is an error.", variant: n = "danger", showBack: r = !0 }) => /* @__PURE__ */ G("div", {
	className: "flex-1 flex flex-col items-center justify-center p-8 text-center bg-surface-subtle",
	children: [
		/* @__PURE__ */ W("div", {
			className: `w-16 h-16 ${Un[n]} rounded-full flex items-center justify-center mb-6`,
			children: /* @__PURE__ */ W(re, { size: 32 })
		}),
		/* @__PURE__ */ W("h1", {
			className: "text-[length:var(--font-size-title)] font-semibold text-ink mb-2",
			children: e
		}),
		/* @__PURE__ */ W("p", {
			className: "text-[length:var(--font-size-base)] text-ink-muted max-w-md mx-auto mb-8",
			children: t
		}),
		r && /* @__PURE__ */ W(Lt, {
			variant: "secondary",
			onClick: () => window.history.back(),
			children: "Go Back"
		})
	]
}), Gn = ({ isOpen: e, onClose: t, onConfirm: n, title: r = "Delete Record", prompt: i, itemName: a, message: o, loading: s = !1, deleteLabel: c = "Delete" }) => /* @__PURE__ */ W(nn, {
	isOpen: e,
	onClose: () => !s && t(),
	title: r,
	footer: /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W(Lt, {
		variant: "secondary",
		onClick: t,
		disabled: s,
		children: "Cancel"
	}), /* @__PURE__ */ W(Lt, {
		variant: "danger",
		icon: ae,
		onClick: n,
		loading: s,
		children: c
	})] }),
	children: /* @__PURE__ */ G("div", {
		className: "flex items-start gap-4",
		children: [/* @__PURE__ */ W("div", {
			className: "w-10 h-10 rounded-full bg-danger-soft flex items-center justify-center shrink-0",
			children: /* @__PURE__ */ W(f, {
				className: "text-danger",
				size: 20
			})
		}), /* @__PURE__ */ W("div", {
			className: "space-y-2",
			children: o || /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("p", {
				className: "font-semibold text-ink",
				children: i || (a ? `Are you sure you want to permanently delete "${a}"?` : "Permanently delete this record?")
			}), /* @__PURE__ */ W("p", {
				className: "text-ink-muted text-[length:var(--font-size-base)]",
				children: a ? /* @__PURE__ */ G(U, { children: [
					"Removing ",
					/* @__PURE__ */ G("span", {
						className: "font-bold text-ink",
						children: [
							"\"",
							a,
							"\""
						]
					}),
					" will erase all associated records from the master. This action cannot be reversed."
				] }) : /* @__PURE__ */ W(U, { children: "Removing this record will erase all associated data. This action cannot be reversed." })
			})] })
		})]
	})
}), Kn = ({ value: e, onChange: t, className: n = "", label: r, placeholder: i = "Select Date Range", disabled: a = !1, minDate: s, maxDate: l }) => {
	let f = s ? Xe(s) : "", p = l ? Xe(l) : "", h = (e) => e && (f && e < f ? f : p && e > p ? p : e), _ = (e) => (!f || e.from >= f) && (!p || e.to <= p), [y, b] = d(!1), [x, S] = d("Custom"), [C, w] = d(e), T = u(null), E = u(null), [D, O] = d(null), k = [
		"Today",
		"Yesterday",
		"Last 7 Days",
		"Last 30 Days",
		"This Month",
		"Last Month",
		"Custom"
	], A = (e) => {
		if (!e || !e.from || !e.to) return "Custom";
		let t = /* @__PURE__ */ new Date(), n = new Date(t.getFullYear(), t.getMonth(), t.getDate()), r = (e) => {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r);
		}, i = r(e.from), a = r(e.to);
		if (i.getTime() === n.getTime() && a.getTime() === n.getTime()) return "Today";
		let o = new Date(n);
		if (o.setDate(n.getDate() - 1), i.getTime() === o.getTime() && a.getTime() === o.getTime()) return "Yesterday";
		let s = new Date(n);
		if (s.setDate(n.getDate() - 6), i.getTime() === s.getTime() && a.getTime() === n.getTime()) return "Last 7 Days";
		let c = new Date(n);
		if (c.setDate(n.getDate() - 29), i.getTime() === c.getTime() && a.getTime() === n.getTime()) return "Last 30 Days";
		let l = new Date(n.getFullYear(), n.getMonth(), 1), u = new Date(n.getFullYear(), n.getMonth() + 1, 0);
		if (i.getTime() === l.getTime() && a.getTime() === u.getTime()) return "This Month";
		let d = new Date(n.getFullYear(), n.getMonth() - 1, 1), f = new Date(n.getFullYear(), n.getMonth(), 0);
		return i.getTime() === d.getTime() && a.getTime() === f.getTime() ? "Last Month" : "Custom";
	};
	o(() => {
		S(A(e)), w(e);
	}, [e]);
	let ee = () => {
		if (!T.current) return;
		let e = T.current.getBoundingClientRect(), t = Math.min(360, window.innerWidth - 16), n = window.innerWidth, r = window.innerHeight, i = e.left, a = e.right, o = e.top, s = e.bottom, c = i;
		c + t > n - 8 && (c = a - t), c + t > n - 8 && (c = n - t - 8), c < 8 && (c = 8);
		let l = r - s;
		O(l < 280 && o > l ? {
			bottom: r - o + 4,
			left: c,
			width: t,
			isUpwards: !0
		} : {
			top: s + 4,
			left: c,
			width: t,
			isUpwards: !1
		});
	};
	c(() => {
		y && ee();
	}, [y]);
	let { mounted: j, active: M } = ge(y);
	o(() => {
		if (!j) return;
		let e = () => {
			ee();
		}, t = (e) => {
			let t = e.target;
			T.current && !T.current.contains(t) && E.current && !E.current.contains(t) && b(!1);
		}, n = (e) => {
			e.key === "Escape" && b(!1);
		};
		return window.addEventListener("scroll", e, !0), window.addEventListener("resize", e), document.addEventListener("mousedown", t), document.addEventListener("keydown", n), () => {
			window.removeEventListener("scroll", e, !0), window.removeEventListener("resize", e), document.removeEventListener("mousedown", t), document.removeEventListener("keydown", n);
		};
	}, [j]);
	let N = (e) => mt(e), P = (e) => {
		let t = /* @__PURE__ */ new Date(), n = new Date(t.getFullYear(), t.getMonth(), t.getDate()), r = new Date(n), i = new Date(n);
		switch (e) {
			case "Yesterday":
				r.setDate(n.getDate() - 1), i.setDate(n.getDate() - 1);
				break;
			case "Last 7 Days":
				r.setDate(n.getDate() - 6), i.setDate(n.getDate());
				break;
			case "Last 30 Days":
				r.setDate(n.getDate() - 29), i.setDate(n.getDate());
				break;
			case "This Month":
				r = new Date(n.getFullYear(), n.getMonth(), 1), i = new Date(n.getFullYear(), n.getMonth() + 1, 0);
				break;
			case "Last Month": r = new Date(n.getFullYear(), n.getMonth() - 1, 1), i = new Date(n.getFullYear(), n.getMonth(), 0);
		}
		return {
			from: Xe(r),
			to: Xe(i)
		};
	}, F = (e) => e !== "Custom" && !_(P(e)), te = (e) => {
		if (F(e) || (S(e), e === "Custom")) return;
		let n = P(e);
		w(n), t(n), b(!1);
	}, I = typeof document < "u" ? document.body : null;
	return /* @__PURE__ */ G("div", {
		className: Y("relative", n),
		ref: T,
		children: [
			r && /* @__PURE__ */ W("span", {
				className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
				children: r
			}),
			/* @__PURE__ */ G("button", {
				type: "button",
				disabled: a,
				onClick: () => b(!y),
				className: `flex items-center gap-2 pl-[6px] pr-[7px] h-[30px] border border-line-input rounded text-[length:var(--font-size-base)] transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus w-full ${a ? "bg-surface-muted text-ink-light cursor-not-allowed" : "bg-white text-ink hover:border-line-input-hover cursor-pointer"}`,
				children: [
					/* @__PURE__ */ W(m, {
						size: 16,
						className: "text-ink-muted"
					}),
					/* @__PURE__ */ W("span", {
						className: "flex-1 text-left truncate tabular-nums text-[length:var(--font-size-base)]",
						children: e.from && e.to ? `${N(e.from)} - ${N(e.to)}` : i
					}),
					/* @__PURE__ */ W(v, {
						size: 14,
						className: Y("text-ink-muted transition-transform duration-150", y && "rotate-180")
					})
				]
			}),
			j && D && I && K(/* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("div", {
				className: Y("fixed inset-0", "z-[2999] transition-opacity duration-150 ease-out pointer-events-auto", M ? "opacity-100" : "opacity-0 pointer-events-none"),
				onClick: () => b(!1)
			}), /* @__PURE__ */ G("div", {
				ref: E,
				style: {
					position: "fixed",
					top: D.isUpwards ? "auto" : `${D.top}px`,
					bottom: D.isUpwards ? `${D.bottom}px` : "auto",
					left: `${D.left}px`,
					width: `${D.width}px`,
					zIndex: 3e3
				},
				className: Y("bg-white border border-line rounded-dropdown shadow-sm overflow-hidden flex flex-col md:flex-row transition-all duration-150 ease-out transform select-none pointer-events-auto", D.isUpwards ? "origin-bottom" : "origin-top", M ? "opacity-100 scale-100 translate-y-0" : `opacity-0 scale-95 ${D.isUpwards ? "translate-y-1" : "-translate-y-1"} pointer-events-none`),
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ W("div", {
					className: "w-full md:w-[155px] border-b md:border-b-0 md:border-r border-line bg-white flex flex-col shrink-0",
					children: k.map((e) => /* @__PURE__ */ G("button", {
						type: "button",
						disabled: F(e),
						onClick: () => te(e),
						className: Y("w-full flex items-center justify-between gap-2 p-2 text-left text-[length:var(--font-size-base)] font-medium transition-colors border-b border-line/70 last:border-b-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-ink", x === e ? "text-primary bg-primary-soft" : "text-ink hover:bg-dropdown-hover hover:text-primary"),
						children: [/* @__PURE__ */ W("span", {
							className: "break-words leading-tight",
							children: e
						}), x === e && /* @__PURE__ */ W(g, {
							size: 14,
							className: "text-primary shrink-0"
						})]
					}, e))
				}), /* @__PURE__ */ G("div", {
					className: "flex-1 p-4 space-y-4 bg-white",
					children: [/* @__PURE__ */ G("div", {
						className: "space-y-3",
						children: [/* @__PURE__ */ W(_e, {
							label: "From Date",
							type: "date",
							openPickerOnClick: !1,
							showDateFormat: !0,
							min: f || void 0,
							max: p || void 0,
							value: C.from,
							onChange: (e) => {
								w({
									...C,
									from: e.target.value
								}), S("Custom");
							},
							onBlur: () => w((e) => ({
								...e,
								from: h(e.from)
							}))
						}), /* @__PURE__ */ W(_e, {
							label: "To Date",
							type: "date",
							openPickerOnClick: !1,
							showDateFormat: !0,
							min: f || void 0,
							max: p || void 0,
							value: C.to,
							onChange: (e) => {
								w({
									...C,
									to: e.target.value
								}), S("Custom");
							},
							onBlur: () => w((e) => ({
								...e,
								to: h(e.to)
							}))
						})]
					}), /* @__PURE__ */ W("div", {
						className: "pt-2",
						children: /* @__PURE__ */ W(Lt, {
							onClick: () => {
								t({
									from: h(C.from),
									to: h(C.to)
								}), b(!1);
							},
							className: "w-full",
							variant: "primary",
							children: "Apply Range"
						})
					})]
				})]
			})] }), I)
		]
	});
}, qn = ({ trigger: e, items: t, align: n = "right", className: r = "" }) => {
	let [i, a] = d(!1), s = u(null), { mounted: c, active: l } = ge(i);
	return o(() => {
		let e = (e) => {
			s.current && !s.current.contains(e.target) && a(!1);
		};
		return i && document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e);
	}, [i]), /* @__PURE__ */ G("div", {
		className: `relative inline-block text-left ${r}`,
		ref: s,
		children: [/* @__PURE__ */ W("div", {
			onClick: () => a(!i),
			className: "cursor-pointer",
			children: e
		}), c && /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("div", {
			className: `fixed inset-0 z-[49] transition-opacity duration-150 ease-out ${l ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`,
			onClick: (e) => {
				e.stopPropagation(), a(!1);
			}
		}), /* @__PURE__ */ W("div", {
			className: `absolute ${n === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"} mt-1 w-fit min-w-36 max-w-48 bg-white border border-line rounded-dropdown shadow-sm z-50 overflow-hidden transition-all duration-150 ease-out transform select-none ${l ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-1 pointer-events-none"}`,
			children: t.map((e, t) => /* @__PURE__ */ G("button", {
				type: "button",
				disabled: e.disabled,
				className: `w-full flex items-center gap-2 p-2 text-left text-[length:var(--font-size-base)] font-medium transition-colors border-b border-line/70 last:border-b-0 disabled:opacity-50 disabled:cursor-not-allowed
                                    ${e.variant === "success" ? "text-success-text hover:bg-dropdown-hover" : e.variant === "danger" ? "text-danger hover:bg-dropdown-hover" : "text-ink hover:bg-dropdown-hover hover:text-primary"}
                                `,
				onClick: (t) => {
					t.stopPropagation(), e.onClick(), a(!1);
				},
				children: [e.icon && /* @__PURE__ */ W(e.icon, {
					size: 14,
					className: `shrink-0 ${e.variant === "danger" ? "text-danger" : "text-ink-muted"}`
				}), /* @__PURE__ */ W("span", {
					className: "truncate leading-tight",
					children: e.label
				})]
			}, t))
		})] })]
	});
}, Jn = ({ children: e, activeCount: t = 0, align: n, label: r = "Filters", variant: i = "secondary" }) => {
	let [a, s] = d(!1), [c, l] = d("right"), f = u(null), { mounted: p, active: m } = ge(a);
	return o(() => {
		if (!a) return;
		let e = () => {
			if (f.current) {
				let e = f.current.getBoundingClientRect(), t = e.right, n = window.innerWidth - e.left;
				l(t < 288 && n > t ? "left" : "right");
			}
		};
		e(), window.addEventListener("resize", e);
		let t = (e) => {
			let t = e.target, n = document.getElementById("autocomplete-portal");
			n && n.contains(t) || f.current && !f.current.contains(t) && s(!1);
		};
		return document.addEventListener("mousedown", t), () => {
			document.removeEventListener("mousedown", t), window.removeEventListener("resize", e);
		};
	}, [a]), /* @__PURE__ */ G("div", {
		className: "relative inline-block text-left",
		ref: f,
		children: [/* @__PURE__ */ G(Lt, {
			variant: i,
			icon: k,
			onClick: () => s(!a),
			className: "px-2 gap-2",
			children: [
				/* @__PURE__ */ W("span", {
					className: "hidden sm:inline",
					children: r
				}),
				t > 0 && /* @__PURE__ */ W("span", {
					className: "px-1.5 py-0.5 text-[length:var(--font-size-xs)] bg-primary text-white rounded min-w-[20px] text-center font-bold",
					children: t
				}),
				/* @__PURE__ */ W(v, {
					size: 14,
					className: `hidden sm:block transition-transform duration-150 ${a ? "rotate-180" : ""}`
				})
			]
		}), p && /* @__PURE__ */ G(U, { children: [/* @__PURE__ */ W("div", {
			className: `fixed inset-0 z-[99] transition-opacity duration-150 ease-out ${m ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`,
			onClick: () => s(!1)
		}), /* @__PURE__ */ W("div", {
			className: `absolute ${(n || c) === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"} mt-1 w-72 max-w-[calc(100vw-1.5rem)] bg-white border border-line rounded-dropdown shadow-sm z-[100] p-3 flex flex-col gap-4 transition-all duration-150 ease-out transform select-none ${m ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-1 pointer-events-none"}`,
			children: /* @__PURE__ */ W("div", {
				className: "flex flex-col gap-3 max-h-[400px] overflow-y-auto px-0.5",
				children: e
			})
		})] })]
	});
}, Yn = ({ variant: e = "primary", icon: t = L, text: n = "", className: r = "", disabled: i, ...a }) => {
	let o = {
		primary: "bg-primary enabled:hover:bg-primary-hover enabled:active:bg-primary-active text-white border border-transparent",
		success: "bg-success-text enabled:hover:bg-success-text/90 enabled:active:brightness-90 text-white border border-transparent",
		secondary: "bg-white text-ink-strong border border-line-input enabled:hover:bg-surface-subtle enabled:hover:text-ink enabled:active:bg-surface-muted",
		warning: "bg-warning enabled:hover:bg-warning-hover enabled:active:brightness-95 text-warning-on-solid border border-transparent",
		info: "bg-info enabled:hover:bg-info-hover enabled:active:brightness-90 text-white border border-transparent",
		dark: "bg-surface-dark enabled:hover:bg-surface-dark-hover enabled:active:brightness-90 text-white border border-transparent",
		danger: "bg-danger text-white enabled:hover:bg-danger-hover enabled:active:brightness-90 border border-transparent"
	}, s = n && n.trim().length > 0, c = s ? "h-12 px-4 rounded gap-2 text-[length:var(--font-size-md)] font-semibold" : "w-12 h-12 rounded-full";
	return /* @__PURE__ */ G("button", {
		className: `absolute bottom-6 right-6 z-20 shadow-lg enabled:hover:shadow-xl enabled:active:scale-95 enabled:active:shadow-md flex items-center justify-center transition-all duration-150 ease-out cursor-pointer select-none disabled:opacity-45 disabled:saturate-50 disabled:shadow-none disabled:cursor-not-allowed ${o[e]} ${c} ${r}`,
		disabled: i,
		...a,
		children: [t && /* @__PURE__ */ W(t, {
			size: s ? 18 : 22,
			strokeWidth: 2.5
		}), s && /* @__PURE__ */ W("span", {
			className: "mr-1",
			children: n
		})]
	});
}, Xn = ({ children: e, enableEnterNext: t = !0, onKeyDown: n, ...r }) => /* @__PURE__ */ W("form", {
	onKeyDown: (e) => {
		if (n && n(e), t && e.key === "Enter") {
			let t = e.target, n = t.tagName.toLowerCase(), r = t.type;
			if (n === "textarea" || r === "submit") return;
			e.preventDefault();
			let i = e.currentTarget, a = Array.from(i.querySelectorAll("input, select, textarea, button")).filter((e) => {
				let t = window.getComputedStyle(e);
				return t.display !== "none" && t.visibility !== "hidden" && e.getAttribute("tabindex") !== "-1" && !e.disabled;
			}), o = a.indexOf(t);
			if (o > -1 && o < a.length - 1) {
				let e = a[o + 1];
				e.focus(), e instanceof HTMLInputElement && e.select();
			}
		}
	},
	...r,
	children: e
}), Zn = r({}), Qn = (e) => e != null && e !== "" ? /* @__PURE__ */ W("span", { children: e }) : /* @__PURE__ */ W("span", {
	className: "text-ink-light text-[length:var(--font-size-sm)]",
	children: "—"
}), $n = ({ label: e, value: t, labelWidth: n, className: r = "" }) => {
	let i = a(Zn), o = n || i.labelWidth || "120px";
	return /* @__PURE__ */ G("div", {
		className: `grid ${r}`,
		style: { gridTemplateColumns: `${o} 1fr` },
		children: [/* @__PURE__ */ W("div", {
			className: "px-2 py-1 text-[length:var(--font-size-base)] font-semibold text-ink-muted bg-surface-subtle border-r border-line flex items-center shrink-0",
			children: e
		}), /* @__PURE__ */ W("div", {
			className: "px-2 py-1 text-[length:var(--font-size-base)] text-ink flex items-center min-w-0 break-words",
			children: Qn(t)
		})]
	});
}, er = $n, tr = ({ title: e, icon: t, children: n, className: r = "", contentClassName: i, headerClassName: a = "px-3 py-1.5", headerActions: o, variant: s = "default", labelWidth: c }) => {
	let l = s === "table", u = i === void 0 ? l ? "divide-y divide-line" : "p-4 space-y-4" : i, d = l ? `overflow-hidden ${r}` : r;
	return /* @__PURE__ */ W(Zn.Provider, {
		value: { labelWidth: c },
		children: /* @__PURE__ */ G("section", {
			className: `bg-white border border-line rounded shadow-sm transition-all ${d}`,
			children: [e && /* @__PURE__ */ G("div", {
				className: `bg-surface-subtle border-b border-line rounded-t flex items-center justify-between ${a}`,
				children: [/* @__PURE__ */ G("div", {
					className: "flex items-center gap-2",
					children: [t && /* @__PURE__ */ W(t, {
						size: 16,
						className: "text-ink-muted"
					}), /* @__PURE__ */ W("h3", {
						className: "text-[length:var(--font-size-base)] font-semibold text-ink",
						children: e
					})]
				}), o && /* @__PURE__ */ W("div", {
					className: "flex items-center gap-2",
					children: o
				})]
			}), /* @__PURE__ */ W("div", {
				className: u,
				children: n
			})]
		})
	});
};
tr.Row = $n;
// src/components/ui/GridDecoration.tsx
var nr = {
	red: 0,
	blue: 215,
	green: 125,
	purple: 275,
	orange: 30
}, rr = (e) => `rgba(239, 68, 68, ${e})`, ir = (e, t) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='${t}' viewBox='0 0 ${t} ${t}'>${e}</svg>`)}")`, ar = `fill='none' stroke='${rr(.35)}' stroke-width='1.5'`, or = {
	dots: {
		backgroundImage: `radial-gradient(${rr(.45)} 1.5px, transparent 1.5px)`,
		backgroundSize: "18px 18px"
	},
	grid: {
		backgroundImage: `linear-gradient(${rr(.2)} 1px, transparent 1px), linear-gradient(90deg, ${rr(.2)} 1px, transparent 1px)`,
		backgroundSize: "24px 24px"
	},
	squares: {
		backgroundImage: `linear-gradient(${rr(.25)} 2px, transparent 2px), linear-gradient(90deg, ${rr(.25)} 2px, transparent 2px), linear-gradient(${rr(.1)} 1px, transparent 1px), linear-gradient(90deg, ${rr(.1)} 1px, transparent 1px)`,
		backgroundSize: "60px 60px, 60px 60px, 12px 12px, 12px 12px"
	},
	diagonal: { backgroundImage: `repeating-linear-gradient(45deg, ${rr(.18)} 0 2px, transparent 2px 14px)` },
	cross: { backgroundImage: ir(`<path d='M12 7v10M7 12h10' ${ar}/>`, 24) },
	checker: {
		backgroundImage: `conic-gradient(${rr(.12)} 25%, transparent 0 50%, ${rr(.12)} 0 75%, transparent 0)`,
		backgroundSize: "28px 28px"
	},
	rings: { backgroundImage: `repeating-radial-gradient(circle at 50% 50%, transparent 0 14px, ${rr(.2)} 14px 16px)` },
	waves: { backgroundImage: ir(`<path d='M0 20 Q10 10 20 20 T40 20' ${ar}/>`, 40) },
	zigzag: { backgroundImage: ir(`<path d='M0 25 L10 15 L20 25 L30 15 L40 25' ${ar}/>`, 40) },
	hexagon: { backgroundImage: ir(`<path d='M14 2 L26 9 L26 23 L14 30 L2 23 L2 9 Z' ${ar}/>`, 28) },
	triangles: { backgroundImage: ir(`<path d='M16 6 L28 26 L4 26 Z' ${ar}/>`, 32) }
}, sr = [
	"top-[8%] left-[6%] w-16 h-16",
	"top-[40%] left-[22%] w-8 h-8",
	"bottom-[10%] left-[8%] w-24 h-24",
	"top-[12%] left-[45%] w-10 h-10",
	"bottom-[20%] left-[48%] w-14 h-14",
	"top-[20%] right-[10%] w-20 h-20",
	"bottom-[8%] right-[22%] w-9 h-9",
	"top-[55%] right-[4%] w-12 h-12"
], cr = ({ className: e = "", opacity: t = 1, showOverlay: n = !1, color: r = "red", pattern: i = "shapes" }) => {
	let a = or[i];
	return /* @__PURE__ */ G("div", {
		className: `absolute inset-0 z-0 pointer-events-none overflow-hidden ${e}`,
		style: {
			opacity: t,
			filter: nr[r] ? `hue-rotate(${nr[r]}deg)` : void 0
		},
		children: [
			i === "shapes" && /* @__PURE__ */ G(U, { children: [
				/* @__PURE__ */ W("div", { className: "absolute top-[-15%] left-[-10%] w-[60%] h-[60%] bg-red-500/25 rounded-full blur-[110px] animate-pulse" }),
				/* @__PURE__ */ W("div", { className: "absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-red-600/25 rounded-full blur-[110px] animate-pulse" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[30%] left-[20%] w-96 h-96 bg-red-500/15 rounded-full blur-[100px]" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[50%] right-[10%] w-80 h-80 bg-red-400/15 rounded-full blur-[90px]" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[10%] left-[5%] w-6 h-6 bg-red-500/40 rounded-full blur-[1px]" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[25%] left-[15%] w-3 h-3 bg-red-400/40 rounded-full" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[45%] left-[8%] w-8 h-8 border-[3px] border-red-500/20 rounded-full" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[60%] left-[12%] w-5 h-5 bg-red-500/30 rotate-45" }),
				/* @__PURE__ */ W("div", { className: "absolute bottom-[15%] left-[10%] w-10 h-10 border-2 border-red-600/20 rounded-full" }),
				/* @__PURE__ */ W("div", { className: "absolute bottom-[30%] left-[4%] w-4 h-4 bg-red-400/50 rounded-full blur-[2px]" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[15%] right-[8%] w-5 h-5 bg-red-600/40 rounded-full blur-[1px]" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[35%] right-[12%] w-10 h-10 border-[3px] border-red-500/20 rounded rotate-12" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[55%] right-[5%] w-4 h-4 bg-red-500/40 rounded-full" }),
				/* @__PURE__ */ W("div", { className: "absolute bottom-[25%] right-[15%] w-12 h-12 border-2 border-red-500/20 rounded-full" }),
				/* @__PURE__ */ W("div", { className: "absolute bottom-[10%] right-[5%] w-6 h-6 bg-red-600/40 rounded -rotate-12" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[50%] left-[40%] w-2 h-2 bg-red-500/40 rounded-full" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[20%] right-[30%] w-3 h-3 bg-red-500/40 rounded-full" }),
				/* @__PURE__ */ W("div", {
					className: "absolute inset-0 opacity-[0.05]",
					style: {
						backgroundImage: "radial-gradient(circle, #000 1.5px, transparent 1.5px)",
						backgroundSize: "42px 42px"
					}
				}),
				/* @__PURE__ */ G("svg", {
					className: "absolute inset-0 w-full h-full opacity-[0.02]",
					xmlns: "http://www.w3.org/2000/svg",
					children: [/* @__PURE__ */ W("defs", { children: /* @__PURE__ */ W("pattern", {
						id: "grid-decoration-line-pattern",
						width: "100",
						height: "100",
						patternUnits: "userSpaceOnUse",
						patternTransform: "rotate(45)",
						children: /* @__PURE__ */ W("line", {
							x1: "0",
							y1: "0",
							x2: "0",
							y2: "100",
							stroke: "black",
							strokeWidth: "1"
						})
					}) }), /* @__PURE__ */ W("rect", {
						width: "100%",
						height: "100%",
						fill: "url(#grid-decoration-line-pattern)"
					})]
				})
			] }),
			i === "blobs" && /* @__PURE__ */ G(U, { children: [
				/* @__PURE__ */ W("div", { className: "absolute top-[-20%] left-[-10%] w-[55%] h-[90%] bg-red-500/30 rounded-full blur-[60px] animate-pulse" }),
				/* @__PURE__ */ W("div", { className: "absolute bottom-[-25%] right-[-5%] w-[50%] h-[90%] bg-red-400/30 rounded-full blur-[60px] animate-pulse" }),
				/* @__PURE__ */ W("div", { className: "absolute top-[20%] left-[40%] w-[25%] h-[60%] bg-red-600/20 rounded-full blur-[50px]" })
			] }),
			i === "aurora" && /* @__PURE__ */ W("div", {
				className: "absolute inset-0",
				style: { backgroundImage: `radial-gradient(at 15% 20%, ${rr(.35)} 0, transparent 50%), radial-gradient(at 85% 30%, rgba(251, 146, 60, 0.3) 0, transparent 50%), radial-gradient(at 50% 90%, rgba(236, 72, 153, 0.3) 0, transparent 50%)` }
			}),
			i === "bubbles" && sr.map((e) => /* @__PURE__ */ W("div", { className: `absolute ${e} rounded-full border-2 border-red-500/30 bg-red-500/10` }, e)),
			a && /* @__PURE__ */ W("div", {
				className: "absolute inset-0",
				style: a
			}),
			n && /* @__PURE__ */ W("div", { className: "absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-50" })
		]
	});
}, lr = ({ icon: e, variant: t = "secondary", appearance: n = "soft", pill: r = !1, size: i = "md", loading: a = !1, className: o = "", disabled: s, ...c }) => {
	let l = {
		soft: {
			primary: "text-primary bg-primary-soft border-primary-border enabled:hover:bg-primary-border enabled:active:brightness-95",
			dark: "text-ink bg-surface-dark-soft border-line-dark enabled:hover:bg-line-dark enabled:active:brightness-95",
			success: "text-success-text bg-success-soft border-success-border enabled:hover:bg-success-border enabled:active:brightness-95",
			warning: "text-warning-text bg-warning-soft border-warning-soft-border enabled:hover:bg-warning-soft-border enabled:active:brightness-95",
			danger: "text-danger bg-danger-soft border-danger-border enabled:hover:bg-danger-border enabled:active:brightness-95",
			info: "text-primary bg-primary-soft border-primary-border enabled:hover:bg-primary-border enabled:active:brightness-95",
			secondary: "text-ink-muted bg-surface-subtle border-line enabled:hover:bg-line enabled:hover:text-ink enabled:active:brightness-95"
		}[t],
		solid: `${X[t]} enabled:hover:brightness-95 enabled:active:brightness-90`,
		outline: `${Q[t]} enabled:hover:bg-surface-subtle enabled:active:bg-surface-muted`,
		text: `${Q[t]} border-transparent! shadow-none! enabled:hover:bg-surface-muted enabled:active:bg-surface-tint`
	}, u = {
		sm: "h-7 w-7 p-1.5",
		md: "h-[30px] w-[30px] p-1.5",
		lg: "h-11 w-11 p-2"
	}, d = {
		sm: 14,
		md: 16,
		lg: 20
	};
	return /* @__PURE__ */ W("button", {
		className: `inline-flex items-center justify-center transition-all duration-150 ease-out border shrink-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer select-none enabled:active:scale-95 enabled:active:shadow-none disabled:opacity-45 disabled:saturate-50 disabled:shadow-none disabled:cursor-not-allowed ${r ? "rounded-full" : "rounded"} ${l[n]} ${u[i]} ${o}`,
		disabled: s || a,
		...c,
		children: a ? /* @__PURE__ */ W("div", { className: "border-2 border-current border-t-transparent rounded-full animate-spin h-3.5 w-3.5" }) : /* @__PURE__ */ W(e, {
			size: d[i],
			strokeWidth: 2
		})
	});
}, ur = (e) => e == null || e === "" ? "-" : e;
function dr({ title: e, icon: t, plain: n = !1 }) {
	return /* @__PURE__ */ G("h3", {
		className: Y("detail-section-header flex items-center gap-2 font-semibold", n ? "border-b border-line px-0" : "border-b border-line"),
		children: [t && /* @__PURE__ */ W(t, {
			size: 15,
			className: "shrink-0 text-ink-muted"
		}), e]
	});
}
function fr({ items: e, columns: t = 1, appearance: n = "bordered" }) {
	let r = t === 2;
	return n === "stacked" ? /* @__PURE__ */ W("dl", {
		className: Y("grid gap-x-4 gap-y-3 p-3", r && "sm:grid-cols-2"),
		children: e.map(({ label: e, value: t, fullWidth: n }) => /* @__PURE__ */ G("div", {
			className: Y("flex min-w-0 flex-col gap-0.5", n && "sm:col-span-2"),
			children: [/* @__PURE__ */ W("dt", {
				className: "text-[length:var(--font-size-xs)] font-semibold tracking-wide text-ink-muted uppercase",
				children: e
			}), /* @__PURE__ */ W("dd", {
				className: "break-words text-ink",
				children: ur(t)
			})]
		}, e))
	}) : /* @__PURE__ */ W("dl", {
		className: Y("-mb-px grid", r && "sm:grid-cols-2"),
		children: e.map(({ label: e, value: t, fullWidth: i }) => /* @__PURE__ */ G("div", {
			className: Y("detail-section-row flex min-w-0", n !== "plain" && "border-b", n === "striped" && "even:bg-surface-subtle", r && !i && "sm:odd:border-r", i && "sm:col-span-2"),
			children: [/* @__PURE__ */ W("dt", {
				className: Y("detail-section-label shrink-0 font-medium", n === "bordered" && "detail-section-label-bg border-r"),
				children: e
			}), /* @__PURE__ */ W("dd", {
				className: "detail-section-value min-w-0 flex-1 break-words",
				children: ur(t)
			})]
		}, e))
	});
}
function pr({ title: e, icon: t, items: n, columns: r, appearance: i = "bordered", className: a }) {
	let o = i === "plain";
	return /* @__PURE__ */ G("section", {
		className: Y("overflow-hidden", !o && "detail-section-box shadow-xs", a),
		children: [e && /* @__PURE__ */ W(dr, {
			title: e,
			icon: t,
			plain: o
		}), /* @__PURE__ */ W(fr, {
			items: n,
			columns: r,
			appearance: i
		})]
	});
}
// src/components/ui/ListItem.tsx
var mr = ({ onClick: e, avatarChar: t, children: n, className: r = "", rightElement: i, selected: a = !1, disabled: o = !1, roundAvatar: s = !1, accent: c = !1, variant: l = "primary" }) => {
	let u = r.includes("bg-") ? "" : a ? "bg-primary-soft" : "bg-white hover:bg-surface-subtle active:bg-primary-soft";
	return /* @__PURE__ */ G("button", {
		onClick: e,
		disabled: o,
		className: `relative w-full text-left ${c ? "pl-3.5 pr-2.5" : "px-2.5"} py-1.5 transition-colors duration-150 ease-out flex items-center gap-2.5 border-b border-line last:border-b-0 focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${u} ${r}`,
		children: [
			c && /* @__PURE__ */ W("span", { className: `absolute inset-y-1.5 left-1 w-[3px] rounded-full ${$[l]}` }),
			t !== void 0 && /* @__PURE__ */ W("div", {
				className: `w-8 h-8 ${s ? "rounded-full" : "rounded"} bg-primary-soft flex items-center justify-center shrink-0 text-primary font-semibold text-[length:var(--font-size-md)]`,
				children: t || "?"
			}),
			/* @__PURE__ */ W("div", {
				className: "flex-1 min-w-0 leading-tight",
				children: n
			}),
			i
		]
	});
}, hr = ({ children: e, icon: t, iconSize: n = 14, variant: r, dashed: i = !1, pill: a = !1, size: o = "md", className: s = "", ...c }) => /* @__PURE__ */ G("button", {
	className: `
                ${{
		sm: "h-7 px-3 text-[length:var(--font-size-sm)]",
		md: "h-[30px] px-4 text-[length:var(--font-size-base)]",
		lg: "h-10 px-5 text-[length:var(--font-size-md)]"
	}[o]} flex items-center justify-center gap-2 font-semibold cursor-pointer select-none border
                enabled:active:scale-[0.98]
                disabled:opacity-45 disabled:saturate-50 disabled:cursor-not-allowed
                ${r ? `${Q[r]} enabled:hover:bg-surface-subtle enabled:active:bg-surface-muted` : "text-primary border-primary/20 enabled:hover:bg-primary/5 enabled:active:bg-primary/10"}
                ${i ? "border-dashed" : ""} ${a ? "rounded-full" : "rounded"}
                transition-all duration-150 ease-out
                ${s}
            `,
	...c,
	children: [t && /* @__PURE__ */ W(t, { size: n }), e]
}), gr = [
	"Poor",
	"Fair",
	"Good",
	"Very Good",
	"Excellent"
], _r = [
	{
		Icon: p,
		activeClass: "text-danger bg-danger-soft border-danger-border",
		defaultLabel: "Poor"
	},
	{
		Icon: A,
		activeClass: "text-warning-text bg-warning-soft border-warning-soft-border",
		defaultLabel: "Fair"
	},
	{
		Icon: F,
		activeClass: "text-warning-hover bg-warning-soft border-warning-soft-border",
		defaultLabel: "Good"
	},
	{
		Icon: ie,
		activeClass: "text-primary bg-primary-soft border-primary-border",
		defaultLabel: "Very Good"
	},
	{
		Icon: N,
		activeClass: "text-success-text bg-success-soft border-success-border",
		defaultLabel: "Excellent"
	}
];
function vr({ value: e, onChange: t, label: n, required: r, max: i = 5, size: a = 22, color: o = "yellow", showValue: s = !1, allowHalf: c = !1, showLabel: l = !1, labels: u = gr, variant: f = "star" }) {
	let [p, m] = d(null), h = {
		yellow: "text-yellow-400 fill-yellow-400",
		red: "text-danger fill-danger",
		green: "text-success fill-success",
		blue: "text-primary fill-primary"
	}, g = !!t, _ = p ?? e, v = f === "smiley" ? _r.length : i, y = _ > 0 && u.length > 0 ? Math.min(u.length - 1, Math.max(0, Math.ceil(_ / v * u.length) - 1)) : -1, b = y >= 0 ? u[y] : "";
	return /* @__PURE__ */ G("div", { children: [n && /* @__PURE__ */ G("label", {
		className: "block text-[length:var(--font-size-base)] font-semibold text-ink mb-1",
		children: [
			n,
			" ",
			r && /* @__PURE__ */ W("span", {
				className: "text-danger",
				children: "*"
			})
		]
	}), /* @__PURE__ */ G("div", {
		className: "flex flex-wrap items-center gap-1.5",
		onMouseLeave: () => g && m(null),
		children: [
			f === "smiley" ? _r.map(({ Icon: e, activeClass: n, defaultLabel: r }, i) => {
				let o = i + 1, s = Math.round(_) === o;
				return /* @__PURE__ */ W("button", {
					type: "button",
					onClick: () => t?.(o),
					onMouseEnter: () => g && m(o),
					disabled: !g,
					title: u[i] ?? r,
					className: `inline-flex items-center justify-center rounded-full border p-1 transition-all duration-150 focus:outline-none ${s ? `${n} scale-110` : g ? "border-transparent text-ink-light hover:bg-surface-subtle hover:text-ink-muted cursor-pointer" : "border-transparent text-line cursor-default"}`,
					children: /* @__PURE__ */ W(e, { size: a })
				}, o);
			}) : Array.from({ length: i }, (e, t) => t + 1).map((n) => {
				let r = _ >= n, s = !r && (c || e % 1 != 0) && _ >= n - .5, l = /* @__PURE__ */ G("span", {
					className: "relative inline-flex shrink-0",
					style: {
						width: a,
						height: a
					},
					children: [/* @__PURE__ */ W(B, {
						size: a,
						className: "text-line"
					}), (r || s) && /* @__PURE__ */ W("span", {
						className: "pointer-events-none absolute inset-y-0 left-0 overflow-hidden",
						style: { width: r ? "100%" : "50%" },
						children: /* @__PURE__ */ W(B, {
							size: a,
							className: h[o]
						})
					})]
				});
				return c && g ? /* @__PURE__ */ G("div", {
					className: "relative inline-flex",
					style: {
						width: a,
						height: a
					},
					children: [
						l,
						/* @__PURE__ */ W("button", {
							type: "button",
							"aria-label": `Rate ${n - .5} out of ${i}`,
							onMouseEnter: () => m(n - .5),
							onClick: () => t?.(n - .5),
							className: "absolute inset-y-0 left-0 w-1/2 cursor-pointer focus:outline-none"
						}),
						/* @__PURE__ */ W("button", {
							type: "button",
							"aria-label": `Rate ${n} out of ${i}`,
							onMouseEnter: () => m(n),
							onClick: () => t?.(n),
							className: "absolute inset-y-0 right-0 w-1/2 cursor-pointer focus:outline-none"
						})
					]
				}, n) : /* @__PURE__ */ W("button", {
					type: "button",
					onClick: () => t?.(n),
					onMouseEnter: () => g && m(n),
					disabled: !g,
					className: `inline-flex transition-transform duration-150 focus:outline-none ${g ? "cursor-pointer hover:scale-105" : "cursor-default"}`,
					children: l
				}, n);
			}),
			l && b && /* @__PURE__ */ W("span", {
				className: "ml-1 rounded border border-line bg-surface-muted px-2 py-0.5 text-[length:var(--font-size-xs)] font-semibold text-ink",
				children: b
			}),
			s && /* @__PURE__ */ G("span", {
				className: "ml-0.5 text-[length:var(--font-size-base)] font-semibold text-ink font-numeric",
				children: [
					e,
					" / ",
					v
				]
			})
		]
	})] });
}
// src/components/ui/StatCard.tsx
var yr = {
	sm: {
		card: "p-1.5 gap-1.5",
		accentPad: "pl-1.5",
		label: "text-[length:var(--font-size-xs)] leading-4",
		value: "text-[length:var(--font-size-lg)] leading-5",
		skeleton: "h-[18px] mt-0.5",
		trend: "text-[length:var(--font-size-2xs)] leading-3.5",
		iconBox: "w-9 h-9",
		iconBoxTrend: "w-[50px] h-[50px]",
		iconSize: 17,
		iconSizeTrend: 21
	},
	md: {
		card: "p-2 gap-2",
		accentPad: "pl-2",
		label: "text-[length:var(--font-size-sm)] leading-[18px]",
		value: "text-[length:var(--font-size-h4)] leading-6",
		skeleton: "h-[22px] mt-0.5",
		trend: "text-[length:var(--font-size-xs)] leading-4",
		iconBox: "w-[42px] h-[42px]",
		iconBoxTrend: "w-[58px] h-[58px]",
		iconSize: 20,
		iconSizeTrend: 24
	},
	lg: {
		card: "p-3 gap-3",
		accentPad: "pl-3",
		label: "text-[length:var(--font-size-base)] leading-5",
		value: "text-[length:var(--font-size-h3)] leading-7",
		skeleton: "h-[26px] mt-0.5",
		trend: "text-[length:var(--font-size-sm)] leading-4",
		iconBox: "w-12 h-12",
		iconBoxTrend: "w-16 h-16",
		iconSize: 22,
		iconSizeTrend: 26
	}
}, br = ({ label: e, value: t, icon: n, color: r = "text-primary", bg: i = "bg-primary-soft", className: a = "", isLoading: o = !1, variant: s = "primary", appearance: c = "default", trend: l, size: u = "md", roundIcon: d = !1, pill: f = !1 }) => {
	let p = c === "soft" || c === "solid", m = {
		default: "bg-white border-line hover:border-line-input-hover",
		accent: `bg-white border-line border-l-4 ${fe[s]}`,
		soft: Z[s],
		solid: X[s]
	}[c], h = yr[u], g = !!l, _ = g ? h.iconBoxTrend : h.iconBox, v = g ? h.iconSizeTrend : h.iconSize;
	return /* @__PURE__ */ G("div", {
		className: `relative overflow-hidden ${h.card} ${c === "accent" ? h.accentPad : ""} ${f ? "rounded-full" : "rounded-[var(--radius-detail-modal)]"} border ${m} shadow-xs flex items-center transition-colors cursor-default group ${a}`,
		children: [n && /* @__PURE__ */ W("div", {
			className: `${_} ${d || f ? "rounded-full" : "rounded"} ${p ? "bg-white/25" : `${i} ${r}`} flex items-center justify-center shrink-0`,
			children: /* @__PURE__ */ W(n, { size: v })
		}), /* @__PURE__ */ G("div", {
			className: "flex flex-col flex-1 min-w-0",
			children: [
				/* @__PURE__ */ W("span", {
					className: `${h.label} font-medium truncate ${p ? "" : "text-ink-muted"}`,
					children: e
				}),
				o ? /* @__PURE__ */ W("div", { className: `${h.skeleton} w-16 bg-surface-tint animate-pulse rounded` }) : /* @__PURE__ */ W("span", {
					className: `${h.value} font-bold truncate ${p ? "" : "text-ink"}`,
					children: t
				}),
				l && /* @__PURE__ */ W("span", {
					className: `${h.trend} font-semibold ${p ? "" : l.startsWith("-") ? "text-danger-text" : "text-success-text"}`,
					children: l
				})
			]
		})]
	});
}, xr = (e) => e.align === "right" ? "text-right tabular-nums" : "text-left";
function Sr({ columns: e, rows: t, total: n, appearance: r }) {
	return /* @__PURE__ */ W("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ G("table", {
			className: "w-full border-collapse",
			children: [
				/* @__PURE__ */ W("thead", { children: /* @__PURE__ */ W("tr", {
					className: "border-b border-line text-ink-muted",
					children: e.map((e) => /* @__PURE__ */ W("th", {
						className: Y("px-2.5 py-1.5 font-semibold whitespace-nowrap", xr(e)),
						children: e.header
					}, e.header))
				}) }),
				/* @__PURE__ */ W("tbody", { children: t.map((t, n) => /* @__PURE__ */ W("tr", {
					className: Y("border-b border-line-subtle last:border-b-0", r === "striped" && "even:bg-surface-subtle"),
					children: e.map((e, n) => /* @__PURE__ */ W("td", {
						className: Y("px-2.5 py-2", xr(e), e.className),
						children: t[n]
					}, e.header))
				}, n)) }),
				n && /* @__PURE__ */ W("tfoot", { children: /* @__PURE__ */ W("tr", {
					className: "border-t-2 border-line bg-surface-subtle font-bold",
					children: e.map((e, t) => /* @__PURE__ */ W("td", {
						className: Y("px-2.5 py-2 whitespace-nowrap", xr(e), e.className, "font-bold"),
						children: n[t]
					}, e.header))
				}) })
			]
		})
	});
}
function Cr() {
	return /* @__PURE__ */ W("div", {
		className: "flex flex-col gap-3 p-3",
		children: [
			40,
			60,
			50,
			70
		].map((e) => /* @__PURE__ */ G("div", {
			className: "flex gap-3",
			children: [/* @__PURE__ */ W(bn, { className: "h-4 w-24 shrink-0" }), /* @__PURE__ */ W(bn, {
				className: "h-4",
				style: { width: `${e}%` }
			})]
		}, e))
	});
}
function wr({ isOpen: e, onClose: t, title: n = "Details", sections: r, footer: i, maxWidth: a = "max-w-lg", appearance: o = "bordered", isLoading: s = !1, position: c }) {
	let l = o === "plain";
	return /* @__PURE__ */ W(nn, {
		isOpen: e,
		onClose: t,
		title: n,
		maxWidth: a,
		footer: i,
		position: c,
		className: "detail-modal",
		children: /* @__PURE__ */ W("div", {
			className: "detail-sections flex flex-col select-text",
			children: s ? /* @__PURE__ */ W("section", {
				className: "detail-section-box overflow-hidden",
				children: /* @__PURE__ */ W(Cr, {})
			}) : r.map((e, t) => "items" in e ? /* @__PURE__ */ W(pr, {
				title: e.title,
				icon: e.icon,
				items: e.items,
				columns: e.columns,
				appearance: o
			}, e.title ?? t) : /* @__PURE__ */ G("section", {
				className: Y("overflow-hidden", !l && "detail-section-box shadow-xs"),
				children: [e.title && /* @__PURE__ */ W(dr, {
					title: e.title,
					icon: e.icon,
					plain: l
				}), "rows" in e ? /* @__PURE__ */ W(Sr, {
					...e,
					appearance: o
				}) : /* @__PURE__ */ W("p", {
					className: Y("px-2.5 py-2 whitespace-pre-line text-ink", l && "px-0"),
					children: e.text
				})]
			}, e.title ?? t))
		})
	});
}
// src/utils/toast.tsx
var Tr = (e, t = {}) => {
	let { type: n = "default", duration: r = n === "loading" ? 1e400 : 3e3, position: i, id: a, ...o } = t;
	return le.custom((t) => /* @__PURE__ */ W(Pn, {
		toast: t,
		type: n,
		title: e,
		onClose: () => le.dismiss(t.id),
		...o
	}), {
		duration: r,
		position: i,
		id: a
	});
}, Er = (e, t, n = {}) => {
	let r = Tr(t.loading, {
		...n,
		type: "loading"
	});
	return e.then(() => Tr(t.success, {
		...n,
		type: "success",
		id: r
	}), () => Tr(t.error, {
		...n,
		type: "error",
		id: r
	})), e;
}, Dr = () => le.dismiss();
export { Wn as AccessDenied, de as Accordion, he as Alert, ve as AutocompleteInput, Ce as Badge, Ue as BottomSheet, Ge as Breadcrumbs, Lt as Button, zt as CameraModal, Sn as CardSkeleton, Ke as Checkbox, vn as CircleProgress, Gn as ConfirmDeleteModal, Ot as DataTable, Nt as DateNavigator, Kn as DateRangePicker, wr as DetailModal, $n as DetailRow, Cn as DetailSkeleton, qn as DropdownMenu, cn as FileUpload, Jn as FilterMenu, Yn as FloatingButton, Xn as Form, tr as FormSection, Zn as FormSectionContext, er as FormSectionRow, cr as GridDecoration, fn as Icon, lr as IconButton, pr as InfoSection, dr as InfoSectionHeader, fr as InfoSectionItems, _e as Input, mr as ListItem, xn as ListSkeleton, nn as Modal, pn as MultiSelect, hr as OutlineButton, Dt as Pagination, _n as Progress, yn as SegmentedControl, Ct as Select, bn as Skeleton, En as Spinner, vr as StarRating, br as StatCard, Dn as Switch, On as Tabs, kn as Textarea, Pn as ToastCard, Fn as Toaster, In as Tooltip, Hn as Typography, fe as accentBorderColors, Y as cn, Dr as dismissAllToasts, $ as fillColors, ot as fmtDate8, st as fmtDateTime, lt as fmtTime12, ct as fmtTime4, xt as formatAppointDateTime, ht as formatDateDash, mt as formatDateDisplay, gt as formatDateFull, ft as formatDateTimeDisplay, vt as formatDateToCompactYYYYMMDD, Xe as formatDateToYYYYMMDD, pt as formatDateWithTime, _t as formatTimeDisplay, bt as formatTimeHHMM, yt as getCurrentTimeString, tt as getEndOfMonthDateString, Qe as getNDaysAgoDateString, St as getNowDateTime14, et as getStartOfMonthDateString, $e as getTodayCompactDateString, Ze as getTodayDateString, ut as isSameDay, dt as isToday, Q as outlineColors, Je as setRequest, Er as showPromiseToast, Tr as showToast, Z as softColors, X as solidColors, it as toDateDb, nt as toDateInput, at as toTimeDb, rt as toTimeInput, qt as triggerProgrammaticBack };
