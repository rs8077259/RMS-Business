import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import laravelAuthApi from "@/lib/authApi"
import {
  Check,
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  PackageCheck,
  RefreshCw,
  Search,
  ShoppingBag,
  Utensils,
  X,
  XCircle,
} from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { useParams } from "react-router"

export interface FoodMenuImage {
  id: string
  food_menu_id: string
  url: string
}

export interface FoodMenu {
  id: string
  name: string
  desc: string
  price: number
  cooking_time: number
  franchise_id: string | null
  food_type_id: number
  meal_type_id: number
  created_at: string | null
  updated_at: string | null
  images: FoodMenuImage[]
}

export interface OrderItem {
  id: number
  order_id: string
  checkout_key: string
  users_id: string
  payment_id: string | null
  restaurant_id: string
  food_menu_id: string
  franchise_id: string | null
  payment_gateway: string
  tip: number
  payed: number
  count: number
  deleted_at: string | null
  price: number
  gst: number
  status: string
  address_id: number
  created_at: string
  updated_at: string
  food_menu: FoodMenu
}

export type OrderResponse = OrderItem[]

export type OrderActionStatus = "accept" | "cooking" | "RFD" | "RC"

interface GroupedOrder {
  order_id: string
  items: OrderItem[]
  totalItemCount: number
  isPaid: boolean
  status: string
  subtotal: number
  totalGst: number
  totalAmount: number
  tip: number
  paymentGateway: string
  createdAt: string
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount || 0)
}

function formatShortOrderId(orderId: string) {
  return orderId.slice(0, 6)
}

function normalizeStatusKey(status?: string) {
  const val = (status || "placed").trim().toLowerCase()
  if (val === "accept" || val === "accepted" || val === "confirmed") {
    return "accept"
  }
  if (val === "cooking") return "cooking"
  if (val === "rfd" || val === "ready" || val === "ready for delivery") {
    return "rfd"
  }
  if (val === "rc" || val === "cancelled" || val === "rejected") {
    return "rc"
  }
  if (val === "completed" || val === "delivered") {
    return "completed"
  }
  return "placed"
}

function getNextStatusAction(status?: string): {
  nextStatus: OrderActionStatus
  label: string
  shortLabel: string
} | null {
  const key = normalizeStatusKey(status)
  if (key === "placed") {
    return { nextStatus: "accept", label: "Accept", shortLabel: "Accept" }
  }
  if (key === "accept") {
    return { nextStatus: "cooking", label: "Start Cooking", shortLabel: "Cook" }
  }
  if (key === "cooking") {
    return { nextStatus: "RFD", label: "Mark Ready", shortLabel: "Ready" }
  }
  return null
}

function deriveOrderStatus(items: OrderItem[]): string {
  const activeItems = items.filter(
    (item) => normalizeStatusKey(item.status) !== "rc"
  )
  if (activeItems.length === 0) return "RC"

  const priority: Record<string, number> = {
    placed: 1,
    accept: 2,
    cooking: 3,
    rfd: 4,
    completed: 5,
  }

  let lowest = activeItems[0]
  for (const item of activeItems) {
    const currentRank = priority[normalizeStatusKey(item.status)] ?? 1
    const lowestRank = priority[normalizeStatusKey(lowest.status)] ?? 1
    if (currentRank < lowestRank) {
      lowest = item
    }
  }
  return lowest.status || "placed"
}

function ActionStepIcon({ status }: { status: OrderActionStatus }) {
  if (status === "accept") {
    return <Check className="h-3.5 w-3.5 shrink-0" />
  }
  if (status === "cooking") {
    return <Flame className="h-3.5 w-3.5 shrink-0 text-orange-600" />
  }
  if (status === "RFD") {
    return <PackageCheck className="h-3.5 w-3.5 shrink-0 text-indigo-600" />
  }
  return <X className="h-3.5 w-3.5 shrink-0" />
}

function getStepButtonClasses(status: OrderActionStatus, compact = false) {
  const height = compact ? "h-7 px-2.5 text-xs" : "h-8 px-3 text-xs"

  if (status === "accept") {
    return `${height} shrink-0 gap-1.5 whitespace-nowrap bg-zinc-900 font-medium text-white shadow-2xs hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200`
  }
  if (status === "cooking") {
    return `${height} shrink-0 gap-1.5 whitespace-nowrap border-border bg-background font-medium text-foreground shadow-2xs hover:border-orange-200 hover:bg-orange-50/60 hover:text-orange-700`
  }
  return `${height} shrink-0 gap-1.5 whitespace-nowrap border-border bg-background font-medium text-foreground shadow-2xs hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700`
}

function CollapsibleCellContent({
  collapsed,
  children,
}: {
  collapsed: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
        collapsed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
      }`}
    >
      <div className={collapsed ? "overflow-hidden" : "min-w-0"}>
        {children}
      </div>
    </div>
  )
}

function OrdersTableSkeleton() {
  return (
    <TableBody>
      {Array.from({ length: 5 }).map((_, rowIndex) => (
        <TableRow key={rowIndex} className="animate-pulse">
          <TableCell className="pl-6">
            <div className="h-4 w-6 rounded bg-muted" />
          </TableCell>
          <TableCell>
            <div className="h-6 w-20 rounded-md bg-muted" />
          </TableCell>
          <TableCell>
            <div className="h-7 w-24 rounded-full bg-muted" />
          </TableCell>
          <TableCell className="text-center">
            <div className="mx-auto h-6 w-10 rounded-md bg-muted" />
          </TableCell>
          <TableCell>
            <div className="h-6 w-16 rounded-full bg-muted" />
          </TableCell>
          <TableCell>
            <div className="h-6 w-20 rounded-full bg-muted" />
          </TableCell>
          <TableCell className="text-right">
            <div className="ml-auto h-5 w-20 rounded bg-muted" />
          </TableCell>
          <TableCell className="pr-6 text-right">
            <div className="ml-auto h-8 w-28 rounded-md bg-muted" />
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  )
}

function StatusBadge({ status }: { status: string }) {
  const key = normalizeStatusKey(status)

  if (key === "accept") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-emerald-700">
        <CheckCircle2 className="h-3 w-3 shrink-0" />
        Accepted
      </span>
    )
  }

  if (key === "cooking") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-orange-700">
        <Flame className="h-3 w-3 shrink-0" />
        Cooking
      </span>
    )
  }

  if (key === "rfd") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-indigo-700">
        <PackageCheck className="h-3 w-3 shrink-0" />
        Ready (RFD)
      </span>
    )
  }

  if (key === "completed") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-blue-700 capitalize">
        <Check className="h-3 w-3 shrink-0" />
        {status}
      </span>
    )
  }

  if (key === "rc") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-red-700">
        <XCircle className="h-3 w-3 shrink-0" />
        Cancelled
      </span>
    )
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-amber-700 capitalize">
      <Clock className="h-3 w-3 shrink-0" />
      {status || "Placed"}
    </span>
  )
}

interface OrderItemsCellProps {
  order: GroupedOrder
  onOpenDialog: (orderId: string) => void
}

function OrderItemsCell({ order, onOpenDialog }: OrderItemsCellProps) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setPopoverOpen(true)
  }

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setPopoverOpen(false)
    }, 150)
  }

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={() => {
            setPopoverOpen(false)
            onOpenDialog(order.order_id)
          }}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium whitespace-nowrap text-foreground shadow-2xs transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
        >
          <Utensils className="h-3 w-3 shrink-0 text-muted-foreground" />
          <span className="tabular-nums">
            {order.items.length} {order.items.length === 1 ? "item" : "items"}
          </span>
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        sideOffset={6}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="w-80 p-0 shadow-lg"
      >
        <div className="border-b bg-muted/40 px-3 py-2">
          <p className="text-xs font-semibold text-foreground">
            Order #{order.order_id}
          </p>
          <p className="text-[11px] text-muted-foreground">
            Click badge to manage individual items
          </p>
        </div>

        <div className="max-h-60 overflow-y-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-8 pl-3 text-[11px]">Item</TableHead>
                <TableHead className="h-8 text-center text-[11px]">
                  Qty
                </TableHead>
                <TableHead className="h-8 pr-3 text-right text-[11px]">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.items.map((item) => (
                <TableRow key={item.id} className="hover:bg-muted/30">
                  <TableCell className="py-2 pl-3 text-xs font-medium capitalize">
                    {item.food_menu?.name || `Item #${item.food_menu_id}`}
                  </TableCell>
                  <TableCell className="py-2 text-center text-xs text-muted-foreground tabular-nums">
                    ×{item.count}
                  </TableCell>
                  <TableCell className="py-2 pr-3 text-right">
                    <StatusBadge status={item.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default function Order() {
  const [loading, setLoading] = useState(true)
  const [orderItems, setOrderItems] = useState<OrderResponse>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [updatingKey, setUpdatingKey] = useState<string | null>(null)
  const [collapsingOrderIds, setCollapsingOrderIds] = useState<string[]>([])
  const collapseTimersRef = useRef<
    Record<string, ReturnType<typeof setTimeout>>
  >({})
  const params = useParams()

  useEffect(() => {
    return () => {
      Object.values(collapseTimersRef.current).forEach(clearTimeout)
    }
  }, [])

  function triggerOrderCollapse(orderId: string) {
    setSelectedOrderId((prev) => (prev === orderId ? null : prev))
    setCollapsingOrderIds((prev) =>
      prev.includes(orderId) ? prev : [...prev, orderId]
    )

    if (collapseTimersRef.current[orderId]) {
      clearTimeout(collapseTimersRef.current[orderId])
    }

    collapseTimersRef.current[orderId] = setTimeout(() => {
      setOrderItems((prev) => prev.filter((item) => item.order_id !== orderId))
      setCollapsingOrderIds((prev) => prev.filter((id) => id !== orderId))
      delete collapseTimersRef.current[orderId]
    }, 300)
  }

  function fetch_orders() {
    setLoading(true)
    laravelAuthApi
      .get<OrderResponse>(`restaurant/${params.id}/orders`)
      .then((response) => {
        setOrderItems(Array.isArray(response.data) ? response.data : [])
      })
      .finally(() => {
        setLoading(false)
      })
  }

  async function handleUpdateOrderStatus(
    orderId: string,
    status: OrderActionStatus,
    fid?: string
  ) {
    const actionKey = fid ? `${orderId}:${fid}` : `${orderId}:all`
    setUpdatingKey(actionKey)

    try {
      await laravelAuthApi.post(
        `restaurant/${params.id}/orders/${orderId}/${status}`,
        fid ? { fid } : undefined
      )

      const nextItems = orderItems.map((item) => {
        if (item.order_id !== orderId) return item
        if (fid) {
          return String(item.food_menu_id) === String(fid)
            ? { ...item, status }
            : item
        }
        if (status !== "RC" && normalizeStatusKey(item.status) === "rc") {
          return item
        }
        return { ...item, status }
      })

      setOrderItems(nextItems)

      const updatedOrderItems = nextItems.filter(
        (item) => !item.deleted_at && item.order_id === orderId
      )
      const isOrderCanceled =
        status === "RC" &&
        (!fid || deriveOrderStatus(updatedOrderItems) === "RC")

      if (isOrderCanceled) {
        triggerOrderCollapse(orderId)
      }
    } catch {
      fetch_orders()
    } finally {
      setUpdatingKey(null)
    }
  }

  useEffect(() => {
    fetch_orders()
  }, [params.id])

  const groupedOrders = useMemo<GroupedOrder[]>(() => {
    const map = new Map<string, GroupedOrder>()

    for (const item of orderItems) {
      if (item.deleted_at) continue

      const existing = map.get(item.order_id)
      const isCancelled = normalizeStatusKey(item.status) === "rc"
      const itemQty = isCancelled ? 0 : Number(item.count) || 0
      const itemPrice = isCancelled ? 0 : Number(item.price) || 0
      const itemGst = isCancelled ? 0 : Number(item.gst) || 0

      if (!existing) {
        map.set(item.order_id, {
          order_id: item.order_id,
          items: [item],
          totalItemCount: itemQty,
          isPaid: Number(item.payed) === 1,
          status: item.status,
          subtotal: itemPrice,
          totalGst: itemGst,
          totalAmount: itemPrice + itemGst,
          tip: Number(item.tip) || 0,
          paymentGateway: item.payment_gateway,
          createdAt: item.created_at,
        })
      } else {
        existing.items.push(item)
        existing.totalItemCount += itemQty
        existing.subtotal += itemPrice
        existing.totalGst += itemGst
        existing.totalAmount = existing.subtotal + existing.totalGst
        existing.isPaid = existing.isPaid || Number(item.payed) === 1
      }
    }

    for (const order of map.values()) {
      order.status = deriveOrderStatus(order.items)
    }

    return Array.from(map.values())
  }, [orderItems])

  const selectedOrder = useMemo(
    () =>
      groupedOrders.find((order) => order.order_id === selectedOrderId) || null,
    [groupedOrders, selectedOrderId]
  )

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return groupedOrders

    return groupedOrders.filter((order) => {
      const matchesId = order.order_id.toLowerCase().includes(query)
      const matchesStatus = order.status.toLowerCase().includes(query)
      const matchesItem = order.items.some((item) =>
        item.food_menu?.name?.toLowerCase().includes(query)
      )
      return matchesId || matchesStatus || matchesItem
    })
  }, [groupedOrders, searchQuery])

  const selectedOrderNextAction = selectedOrder
    ? getNextStatusAction(selectedOrder.status)
    : null
  const selectedOrderStatusKey = selectedOrder
    ? normalizeStatusKey(selectedOrder.status)
    : "placed"

  return (
    <div className="min-h-full w-full bg-muted/20 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Page Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Manage Orders
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Monitor incoming orders and manage your kitchen queue.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={fetch_orders}
              disabled={loading}
              className="h-9 gap-2 bg-background"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </Button>
          </div>
        </header>

        {/* Main Orders Card */}
        <Card className="overflow-hidden rounded-xl border-border/60 shadow-xs">
          <CardHeader className="flex flex-col gap-4 border-b bg-card px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <CardTitle className="text-base font-semibold">
                  Order Queue
                </CardTitle>
                {!loading && (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary tabular-nums">
                    {filteredOrders.length}
                  </span>
                )}
              </div>
              <CardDescription className="text-xs">
                Review incoming orders and advance item preparation stages.
              </CardDescription>
            </div>

            {/* Search Filter */}
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ID, item, or status..."
                className="h-9 w-full rounded-lg border border-input bg-background pr-8 pl-9 text-sm shadow-2xs transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-16 pl-6 text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Sr. No
                    </TableHead>
                    <TableHead className="text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Order ID
                    </TableHead>
                    <TableHead className="text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Items
                    </TableHead>
                    <TableHead className="w-24 text-center text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Quantity
                    </TableHead>
                    <TableHead className="w-24 text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Paid
                    </TableHead>
                    <TableHead className="w-32 text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Status
                    </TableHead>
                    <TableHead className="w-32 text-right text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Total Amount
                    </TableHead>
                    <TableHead className="w-52 pr-6 text-right text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                {loading ? (
                  <OrdersTableSkeleton />
                ) : (
                  <TableBody>
                    {filteredOrders.length ? (
                      filteredOrders.map((order, index) => {
                        const statusKey = normalizeStatusKey(order.status)
                        const nextAction = getNextStatusAction(order.status)
                        const isOrderUpdating =
                          updatingKey === `${order.order_id}:all`
                        const isCollapsing = collapsingOrderIds.includes(
                          order.order_id
                        )
                        const canCancel =
                          statusKey === "placed" ||
                          statusKey === "accept" ||
                          statusKey === "cooking"
                        const cellCollapseClass = `whitespace-nowrap transition-[padding] duration-300 ease-in-out ${
                          isCollapsing ? "!py-0" : ""
                        }`

                        return (
                          <TableRow
                            key={order.order_id}
                            className={`group transition-colors duration-300 ${
                              isCollapsing
                                ? "pointer-events-none border-b-0 bg-red-50/40"
                                : "hover:bg-muted/30"
                            }`}
                          >
                            {/* Sr No */}
                            <TableCell
                              className={`pl-6 text-sm text-muted-foreground tabular-nums ${cellCollapseClass}`}
                            >
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                {index + 1}
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Order ID */}
                            <TableCell className={cellCollapseClass}>
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                <span
                                  title={`#${order.order_id}`}
                                  className="inline-flex shrink-0 items-center rounded-md border bg-muted/50 px-2 py-1 font-mono text-xs font-semibold whitespace-nowrap text-foreground"
                                >
                                  #{formatShortOrderId(order.order_id)}
                                </span>
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Items (Hover Popover + Click Dialog) */}
                            <TableCell className={cellCollapseClass}>
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                <OrderItemsCell
                                  order={order}
                                  onOpenDialog={setSelectedOrderId}
                                />
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Quantity */}
                            <TableCell
                              className={`text-center ${cellCollapseClass}`}
                            >
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                <span className="inline-flex min-w-8 shrink-0 items-center justify-center rounded-md bg-secondary px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-secondary-foreground tabular-nums">
                                  {order.totalItemCount}
                                </span>
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Paid */}
                            <TableCell className={cellCollapseClass}>
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                {order.isPaid ? (
                                  <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-emerald-700">
                                    Paid
                                  </span>
                                ) : (
                                  <span className="inline-flex shrink-0 items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-red-700">
                                    Unpaid
                                  </span>
                                )}
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Status */}
                            <TableCell className={cellCollapseClass}>
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                <StatusBadge status={order.status} />
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Total Amount */}
                            <TableCell
                              className={`text-right font-semibold text-foreground tabular-nums ${cellCollapseClass}`}
                            >
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                {formatCurrency(order.totalAmount)}
                              </CollapsibleCellContent>
                            </TableCell>

                            {/* Order Action */}
                            <TableCell
                              className={`pr-6 text-right ${cellCollapseClass}`}
                            >
                              <CollapsibleCellContent collapsed={isCollapsing}>
                                {nextAction || canCancel ? (
                                  <div className="inline-flex items-center justify-end gap-1.5">
                                    {nextAction && (
                                      <Button
                                        type="button"
                                        size="sm"
                                        variant={
                                          nextAction.nextStatus === "accept"
                                            ? "default"
                                            : "outline"
                                        }
                                        disabled={isOrderUpdating}
                                        onClick={() =>
                                          handleUpdateOrderStatus(
                                            order.order_id,
                                            nextAction.nextStatus
                                          )
                                        }
                                        className={getStepButtonClasses(
                                          nextAction.nextStatus
                                        )}
                                      >
                                        {isOrderUpdating ? (
                                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                                        ) : (
                                          <ActionStepIcon
                                            status={nextAction.nextStatus}
                                          />
                                        )}
                                        <span>{nextAction.label}</span>
                                      </Button>
                                    )}

                                    {canCancel && (
                                      <Button
                                        type="button"
                                        size="sm"
                                        variant="ghost"
                                        disabled={isOrderUpdating}
                                        onClick={() =>
                                          handleUpdateOrderStatus(
                                            order.order_id,
                                            "RC"
                                          )
                                        }
                                        className="h-8 shrink-0 px-2.5 text-xs font-medium whitespace-nowrap text-muted-foreground hover:bg-red-50 hover:text-red-600"
                                      >
                                        {isOrderUpdating && !nextAction ? (
                                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                        ) : (
                                          "Cancel"
                                        )}
                                      </Button>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-xs font-medium whitespace-nowrap text-muted-foreground">
                                    {statusKey === "rc"
                                      ? "Cancelled"
                                      : "Completed"}
                                  </span>
                                )}
                              </CollapsibleCellContent>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    ) : (
                      <TableRow className="hover:bg-transparent">
                        <TableCell colSpan={8} className="h-56 text-center">
                          <div className="mx-auto flex max-w-xs flex-col items-center justify-center gap-2">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted">
                              <ShoppingBag className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <p className="text-sm font-medium text-foreground">
                              {searchQuery
                                ? "No matching orders"
                                : "No orders yet"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {searchQuery
                                ? `No orders matched "${searchQuery}". Try another search term.`
                                : "New orders will show up here as soon as customers place them."}
                            </p>
                            {searchQuery ? (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="mt-2 h-8 text-xs"
                                onClick={() => setSearchQuery("")}
                              >
                                Clear filter
                              </Button>
                            ) : (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="mt-2 h-8 text-xs"
                                onClick={fetch_orders}
                              >
                                Refresh orders
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                )}
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Items Dialog */}
      <Dialog
        open={Boolean(selectedOrder)}
        onOpenChange={(open) => {
          if (!open) setSelectedOrderId(null)
        }}
      >
        <DialogContent className="sm:max-w-4xl">
          {selectedOrder && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2.5">
                  <DialogTitle className="text-lg">
                    Order #{selectedOrder.order_id}
                  </DialogTitle>
                  <StatusBadge status={selectedOrder.status} />
                  {selectedOrder.isPaid ? (
                    <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 capitalize">
                      Paid ({selectedOrder.paymentGateway || "Online"})
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
                      Unpaid
                    </span>
                  )}
                </div>
                <DialogDescription>
                  {selectedOrder.totalItemCount}{" "}
                  {selectedOrder.totalItemCount === 1 ? "item" : "items"} in
                  this order
                </DialogDescription>
              </DialogHeader>

              <div className="max-h-80 overflow-y-auto rounded-lg border">
                <Table>
                  <TableHeader className="bg-muted/40">
                    <TableRow>
                      <TableHead className="w-10 pl-4">#</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead className="text-center">Prep</TableHead>
                      <TableHead className="text-center">Qty</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">GST</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="pr-4 text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedOrder.items.map((item, idx) => {
                      const imageUrl = item.food_menu?.images?.[0]?.url
                      const itemPrice = Number(item.price) || 0
                      const itemGst = Number(item.gst) || 0
                      const itemTotal = itemPrice + itemGst

                      const itemStatusKey = normalizeStatusKey(item.status)
                      const itemNextAction = getNextStatusAction(item.status)
                      const isItemUpdating =
                        updatingKey ===
                          `${selectedOrder.order_id}:${item.food_menu_id}` ||
                        updatingKey === `${selectedOrder.order_id}:all`
                      const canCancelItem =
                        itemStatusKey === "placed" ||
                        itemStatusKey === "accept" ||
                        itemStatusKey === "cooking"

                      return (
                        <TableRow
                          key={item.id}
                          className={
                            itemStatusKey === "rc" ? "opacity-55" : undefined
                          }
                        >
                          <TableCell className="pl-4 text-xs text-muted-foreground tabular-nums">
                            {idx + 1}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2.5">
                              {imageUrl && (
                                <img
                                  src={imageUrl}
                                  alt={item.food_menu?.name}
                                  className="h-9 w-9 shrink-0 rounded-md border object-cover"
                                />
                              )}
                              <p className="text-sm font-medium text-foreground capitalize">
                                {item.food_menu?.name ||
                                  `Menu #${item.food_menu_id}`}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="text-center text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                            {item.food_menu?.cooking_time
                              ? `${item.food_menu.cooking_time} min`
                              : "-"}
                          </TableCell>
                          <TableCell className="text-center text-sm font-medium tabular-nums">
                            {item.count}
                          </TableCell>
                          <TableCell className="text-right text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                            {formatCurrency(itemPrice)}
                          </TableCell>
                          <TableCell className="text-right text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                            {formatCurrency(itemGst)}
                          </TableCell>
                          <TableCell className="text-right text-sm font-semibold whitespace-nowrap tabular-nums">
                            {formatCurrency(itemTotal)}
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={item.status} />
                          </TableCell>
                          <TableCell className="pr-4 text-right whitespace-nowrap">
                            {itemNextAction || canCancelItem ? (
                              <div className="inline-flex items-center justify-end gap-1">
                                {itemNextAction && (
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant={
                                      itemNextAction.nextStatus === "accept"
                                        ? "default"
                                        : "outline"
                                    }
                                    disabled={isItemUpdating}
                                    onClick={() =>
                                      handleUpdateOrderStatus(
                                        selectedOrder.order_id,
                                        itemNextAction.nextStatus,
                                        item.food_menu_id
                                      )
                                    }
                                    className={`${getStepButtonClasses(
                                      itemNextAction.nextStatus,
                                      true
                                    )} min-w-[74px] justify-center`}
                                  >
                                    {isItemUpdating ? (
                                      <Loader2 className="h-3 w-3 animate-spin" />
                                    ) : (
                                      <ActionStepIcon
                                        status={itemNextAction.nextStatus}
                                      />
                                    )}
                                    <span>{itemNextAction.shortLabel}</span>
                                  </Button>
                                )}

                                {canCancelItem && (
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    disabled={isItemUpdating}
                                    onClick={() =>
                                      handleUpdateOrderStatus(
                                        selectedOrder.order_id,
                                        "RC",
                                        item.food_menu_id
                                      )
                                    }
                                    className="h-7 px-2 text-xs font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600"
                                  >
                                    Cancel
                                  </Button>
                                )}
                              </div>
                            ) : (
                              <span className="text-xs font-medium text-muted-foreground">
                                {itemStatusKey === "rc" ? "Cancelled" : "Done"}
                              </span>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="flex flex-col items-end gap-1.5 border-t pt-3 text-sm">
                <div className="flex w-56 justify-between text-xs text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="tabular-nums">
                    {formatCurrency(selectedOrder.subtotal)}
                  </span>
                </div>
                <div className="flex w-56 justify-between text-xs text-muted-foreground">
                  <span>GST</span>
                  <span className="tabular-nums">
                    {formatCurrency(selectedOrder.totalGst)}
                  </span>
                </div>
                {selectedOrder.tip > 0 && (
                  <div className="flex w-56 justify-between text-xs text-muted-foreground">
                    <span>Tip</span>
                    <span className="tabular-nums">
                      {formatCurrency(selectedOrder.tip)}
                    </span>
                  </div>
                )}
                <div className="flex w-56 justify-between border-t pt-1.5 font-semibold text-foreground">
                  <span>Total Price</span>
                  <span className="tabular-nums">
                    {formatCurrency(selectedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              <DialogFooter className="gap-2 sm:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOrderId(null)}
                  className="h-9"
                >
                  Close
                </Button>

                <div className="flex items-center gap-2">
                  {(selectedOrderStatusKey === "placed" ||
                    selectedOrderStatusKey === "accept" ||
                    selectedOrderStatusKey === "cooking") && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      disabled={updatingKey === `${selectedOrder.order_id}:all`}
                      onClick={() =>
                        handleUpdateOrderStatus(selectedOrder.order_id, "RC")
                      }
                      className="h-9 px-3 text-xs font-medium text-muted-foreground hover:bg-red-50 hover:text-red-600"
                    >
                      Cancel Order
                    </Button>
                  )}

                  {selectedOrderNextAction && (
                    <Button
                      type="button"
                      size="sm"
                      variant={
                        selectedOrderNextAction.nextStatus === "accept"
                          ? "default"
                          : "outline"
                      }
                      disabled={updatingKey === `${selectedOrder.order_id}:all`}
                      onClick={() =>
                        handleUpdateOrderStatus(
                          selectedOrder.order_id,
                          selectedOrderNextAction.nextStatus
                        )
                      }
                      className={`${getStepButtonClasses(
                        selectedOrderNextAction.nextStatus
                      )} h-9 px-4`}
                    >
                      {updatingKey === `${selectedOrder.order_id}:all` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ActionStepIcon
                          status={selectedOrderNextAction.nextStatus}
                        />
                      )}
                      <span>{selectedOrderNextAction.label} All</span>
                    </Button>
                  )}
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
