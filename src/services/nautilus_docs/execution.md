

# Execution

The execution subpackage groups components relating to the execution stack for the platform.

The layered architecture of the execution stack somewhat mirrors the data stack with a central engine, cache layer beneath, database layer beneath, with alternative implementations able to be written on top.

Due to the high-performance, the core components are reusable between both backtest and live implementations - helping to ensure consistent logic for trading operations.

## Components

## Class: ExecAlgorithm

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

ExecAlgorithm(config: ExecAlgorithmConfig | None = None)

The base class for all execution algorithms.

This class allows traders to implement their own customized execution algorithms.

*   **Parameters:** **config** ([_ExecAlgorithmConfig_](/docs/latest/api_reference/config#nautilus_trader.execution.config.ExecAlgorithmConfig) _,_ _optional_) – The execution algorithm configuration.
*   **Raises:** **TypeError** – If config is not of type ExecAlgorithmConfig.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### active\_task\_ids(self) → list

Return the active task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the created synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add to the cache.
*   **Raises:** **KeyError** – If synthetic is already in the cache.

#### cache

The read-only cache for the actor.

*   **Returns:** CacheFacade

#### cancel\_all\_tasks(self) → void

Cancel all queued and active tasks.

#### cancel\_order(self, Order order, ClientId client\_id=None) → void

Cancel the given order with optional routing instructions.

A CancelOrder command will be created and then sent to **either** the OrderEmulator or the ExecutionEngine (depending on whether the order is emulated).

Logs an error if no VenueOrderId has been assigned to the order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.

#### cancel\_task(self, task\_id: [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) → void

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) – The task identifier.

#### clock

The actors clock.

*   **Returns:** Clock

#### config

The actors configuration.

*   **Returns:** NautilusConfig

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_warning\_event(self, type event) → void

Deregister the given event type from warning log levels.

*   **Parameters:** **event** (_type_) – The event class to deregister.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### execute(self, TradingCommand command) → void

Handle the given trading command by processing it with the execution algorithm.

*   **Parameters:** **command** ([_SubmitOrder_](#nautilus_trader.execution.messages.SubmitOrder)) – The command to handle.
*   **Raises:** **ValueError** – If command.exec\_algorithm\_id is not equal to self.id.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### greeks

The read-only greeks calculator for the actor.

*   **Returns:** GreeksCalculator

#### handle\_bar(self, Bar bar, bool historical=False) → void

Handle the given bar data.

If state is `RUNNING` then passes to on\_bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_data(self, Data data) → void

Handle the given data.

If state is `RUNNING` then passes to on\_data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_event(self, Event event) → void

Handle the given event.

If state is `RUNNING` then passes to on\_event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Handle the given funding rate update.

If state is `RUNNING` then passes to on\_funding\_rate.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_bar(self, Bar bar) → void

#### handle\_historical\_data(self, data) → void

Handle the given historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_order\_book\_depth(self, OrderBookDepth10 depth) → void

#### handle\_historical\_quote\_tick(self, QuoteTick tick) → void

#### handle\_historical\_trade\_tick(self, TradeTick tick) → void

#### handle\_index\_price(self, IndexPriceUpdate index\_price) → void

Handle the given index price update.

If state is `RUNNING` then passes to on\_index\_price.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument(self, Instrument instrument) → void

Handle the given instrument.

Passes to on\_instrument if state is `RUNNING`.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_close(self, InstrumentClose update) → void

Handle the given instrument close update.

If state is `RUNNING` then passes to on\_instrument\_close.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_status(self, InstrumentStatus data) → void

Handle the given instrument status update.

If state is `RUNNING` then passes to on\_instrument\_status.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The status update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Handle the given mark price update.

If state is `RUNNING` then passes to on\_mark\_price.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book(self, OrderBook order\_book) → void

Handle the given order book.

Passes to on\_order\_book if state is `RUNNING`.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_deltas(self, deltas) → void

Handle the given order book deltas.

Passes to on\_order\_book\_deltas if state is `RUNNING`. The deltas will be nautilus\_pyo3.OrderBookDeltas if the pyo3\_conversion flag was set for the subscription.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_depth(self, OrderBookDepth10 depth, bool historical=False) → void

Handle the given order book depth

Passes to on\_order\_book\_depth if state is `RUNNING`.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_quote\_tick(self, QuoteTick tick, bool historical=False) → void

Handle the given quote tick.

If state is `RUNNING` then passes to on\_quote\_tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_signal(self, Data signal) → void

Handle the given signal.

If state is `RUNNING` then passes to on\_signal.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_trade\_tick(self, TradeTick tick, bool historical=False) → void

Handle the given trade tick.

If state is `RUNNING` then passes to on\_trade\_tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### has\_active\_tasks(self) → bool

Return a value indicating whether there are any active tasks.

*   **Return type:** bool

#### has\_any\_tasks(self) → bool

Return a value indicating whether there are any queued OR active tasks.

*   **Return type:** bool

#### has\_pending\_requests(self) → bool

Return whether the actor is pending processing for any requests.

*   **Returns:** True if any requests are pending, else False.
*   **Return type:** bool

#### has\_queued\_tasks(self) → bool

Return a value indicating whether there are any queued tasks.

*   **Return type:** bool

#### id

The components ID.

*   **Returns:** ComponentId

#### indicators\_initialized(self) → bool

Return a value indicating whether all indicators are initialized.

*   **Returns:** True if all initialized, else False
*   **Return type:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_pending\_request(self, UUID4 request\_id) → bool

Return whether the request for the given identifier is pending processing.

*   **Parameters:** **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID to check.
*   **Returns:** True if request is pending, else False.
*   **Return type:** bool

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### load(self, dict state) → void

Load the actor/strategy state from the give state dictionary.

Calls on\_load and passes the state.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### log

The actors logger.

*   **Returns:** Logger

#### modify\_order(self, Order order, Quantity quantity=None, Price price=None, Price trigger\_price=None, ClientId client\_id=None) → void

Modify the given order with optional parameters and routing instructions.

An ModifyOrder command will be created and then sent to the RiskEngine.

At least one value must differ from the original order for the command to be valid.

Will use an Order Cancel/Replace Request (a.k.a Order Modification) for FIX protocols, otherwise if order update is not available for the API, then will cancel and replace with a new order using the original ClientOrderId.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The updated quantity for the given order.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated price for the given order (if applicable).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated trigger price for the given order (if applicable).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
*   **Raises:**
    *   **ValueError** – If price is not `None` and order does not have a price.
    *   **ValueError** – If trigger is not `None` and order does not have a trigger\_price.

#### WARNING

If the order is already closed or at PENDING\_CANCEL status then the command will not be generated, and a warning will be logged.

#### modify\_order\_in\_place(self, Order order, Quantity quantity=None, Price price=None, Price trigger\_price=None) → void

Modify the given `INITIALIZED` order in place (immediately) with optional parameters.

At least one value must differ from the original order for the command to be valid.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The updated quantity for the given order.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated price for the given order (if applicable).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated trigger price for the given order (if applicable).
*   **Raises:**
    *   **ValueError** – If order.status is not `INITIALIZED` or `RELEASED`.
    *   **ValueError** – If price is not `None` and order does not have a price.
    *   **ValueError** – If trigger is not `None` and order does not have a trigger\_price.

#### WARNING

If the order is already closed or at PENDING\_CANCEL status then the command will not be generated, and a warning will be logged.

#### msgbus

The message bus for the actor (if registered).

*   **Returns:** MessageBus or `None`

#### on\_bar(self, Bar bar) → void

Actions to be performed when running and receives a bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### on\_data(self, data) → void

Actions to be performed when running and receives data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_degrade(self) → void

Actions to be performed on degrade.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_dispose(self) → void

Actions to be performed on dispose.

Cleanup/release any resources used here.

#### WARNING

System method (not intended to be called by user code).

#### on\_event(self, Event event) → void

Actions to be performed running and receives an event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_fault(self) → void

Actions to be performed on fault.

Cleanup any resources used by the actor here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Actions to be performed when running and receives a funding rate update.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_historical\_data(self, data) → void

Actions to be performed when running and receives historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_index\_price(self, IndexPriceUpdate index\_price) → void

Actions to be performed when running and receives an index price update.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument(self, Instrument instrument) → void

Actions to be performed when running and receives an instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_close(self, InstrumentClose update) → void

Actions to be performed when running and receives an instrument close update.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The instrument close received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_status(self, InstrumentStatus data) → void

Actions to be performed when running and receives an instrument status update.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The instrument status update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_load(self, dict state) → void

Actions to be performed when the actor state is loaded.

Saved state values will be contained in the give state dictionary.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

System method (not intended to be called by user code).

#### on\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Actions to be performed when running and receives a mark price update.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order(self, Order order) → void

Actions to be performed when running and receives an order.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to be handled.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_accepted(self, OrderAccepted event) → void

Actions to be performed when running and receives an order accepted event.

*   **Parameters:** **event** ([_OrderAccepted_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderAccepted)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book(self, OrderBook order\_book) → void

Actions to be performed when running and receives an order book.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_deltas(self, deltas) → void

Actions to be performed when running and receives order book deltas.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_depth(self, depth) → void

Actions to be performed when running and receives an order book depth.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_cancel\_rejected(self, OrderCancelRejected event) → void

Actions to be performed when running and receives an order cancel rejected event.

*   **Parameters:** **event** ([_OrderCancelRejected_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderCancelRejected)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_canceled(self, OrderCanceled event) → void

Actions to be performed when running and receives an order canceled event.

*   **Parameters:** **event** ([_OrderCanceled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderCanceled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_denied(self, OrderDenied event) → void

Actions to be performed when running and receives an order denied event.

*   **Parameters:** **event** ([_OrderDenied_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderDenied)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_emulated(self, OrderEmulated event) → void

Actions to be performed when running and receives an order initialized event.

*   **Parameters:** **event** ([_OrderEmulated_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEmulated)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_event(self, OrderEvent event) → void

Actions to be performed when running and receives an order event.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_expired(self, OrderExpired event) → void

Actions to be performed when running and receives an order expired event.

*   **Parameters:** **event** ([_OrderExpired_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderExpired)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_filled(self, OrderFilled event) → void

Actions to be performed when running and receives an order filled event.

*   **Parameters:** **event** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_initialized(self, OrderInitialized event) → void

Actions to be performed when running and receives an order initialized event.

*   **Parameters:** **event** ([_OrderInitialized_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderInitialized)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_list(self, OrderList order\_list) → void

Actions to be performed when running and receives an order list.

*   **Parameters:** **order\_list** ([_OrderList_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)) – The order list to be handled.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_modify\_rejected(self, OrderModifyRejected event) → void

Actions to be performed when running and receives an order modify rejected event.

*   **Parameters:** **event** ([_OrderModifyRejected_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderModifyRejected)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_pending\_cancel(self, OrderPendingCancel event) → void

Actions to be performed when running and receives an order pending cancel event.

*   **Parameters:** **event** ([_OrderPendingCancel_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderPendingCancel)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_pending\_update(self, OrderPendingUpdate event) → void

Actions to be performed when running and receives an order pending update event.

*   **Parameters:** **event** ([_OrderPendingUpdate_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderPendingUpdate)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_rejected(self, OrderRejected event) → void

Actions to be performed when running and receives an order rejected event.

*   **Parameters:** **event** ([_OrderRejected_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderRejected)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_released(self, OrderReleased event) → void

Actions to be performed when running and receives an order released event.

*   **Parameters:** **event** ([_OrderReleased_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderReleased)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_submitted(self, OrderSubmitted event) → void

Actions to be performed when running and receives an order submitted event.

*   **Parameters:** **event** ([_OrderSubmitted_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderSubmitted)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_triggered(self, OrderTriggered event) → void

Actions to be performed when running and receives an order triggered event.

*   **Parameters:** **event** ([_OrderTriggered_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderTriggered)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_updated(self, OrderUpdated event) → void

Actions to be performed when running and receives an order updated event.

*   **Parameters:** **event** ([_OrderUpdated_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderUpdated)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_position\_changed(self, PositionChanged event) → void

Actions to be performed when running and receives a position changed event.

*   **Parameters:** **event** ([_PositionChanged_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionChanged)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_position\_closed(self, PositionClosed event) → void

Actions to be performed when running and receives a position closed event.

*   **Parameters:** **event** ([_PositionClosed_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionClosed)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_position\_event(self, PositionEvent event) → void

Actions to be performed when running and receives a position event.

*   **Parameters:** **event** ([_PositionEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionEvent)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_position\_opened(self, PositionOpened event) → void

Actions to be performed when running and receives a position opened event.

*   **Parameters:** **event** ([_PositionOpened_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.PositionOpened)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_quote\_tick(self, QuoteTick tick) → void

Actions to be performed when running and receives a quote tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### on\_reset(self) → void

Actions to be performed on reset.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_resume(self) → void

Actions to be performed on resume.

#### WARNING

System method (not intended to be called by user code).

#### on\_save(self) → dict

Actions to be performed when the actor state is saved.

Create and return a state dictionary of values to be saved.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

System method (not intended to be called by user code).

#### on\_signal(self, signal) → void

Actions to be performed when running and receives signal data.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### on\_start(self) → void

Actions to be performed on start.

The intent is that this method is called once per trading ‘run’, when initially starting.

It is recommended to subscribe/request for data here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_stop(self) → void

Actions to be performed on stop.

The intent is that this method is called to pause, or when done for day.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in a user implementation.

#### on\_trade\_tick(self, TradeTick tick) → void

Actions to be performed when running and receives a trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### pending\_requests(self) → set

Return the request IDs which are currently pending processing.

*   **Return type:** set\[[UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)\]

#### portfolio

The read-only portfolio for the actor.

*   **Returns:** PortfolioFacade

#### publish\_data(self, DataType data\_type, Data data) → void

Publish the given data to the message bus.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type being published.
    *   **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data to publish.

#### publish\_signal(self, str name, value, uint64\_t ts\_event=0) → void

Publish the given value as a signal to the message bus.

*   **Parameters:**
    *   **name** (_str_) – The name of the signal being published. The signal name will be converted to title case, with each word capitalized (e.g., ‘example’ becomes ‘SignalExample’).
    *   **value** (_object_) – The signal data to publish.
    *   **ts\_event** (_uint64\_t_ _,_ _optional_) – UNIX timestamp (nanoseconds) when the signal event occurred. If `None` then will timestamp current time.

#### queue\_for\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Queues the callable func to be executed as fn(\*args, \*\*kwargs) sequentially.

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Raises:** **TypeError** – If func is not of type Callable.

#### queued\_task\_ids(self) → list

Return the queued task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### register(self, TraderId trader\_id, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register the execution algorithm with a trader.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the execution algorithm.
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the execution algorithm.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the execution algorithm.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the execution algorithm.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the execution algorithm.

#### WARNING

System method (not intended to be called by user code).

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the actor.

#### WARNING

System method (not intended to be called by user code).

#### register\_executor(self, loop: asyncio.AbstractEventLoop, executor: Executor) → void

Register the given Executor for the actor.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop of the application.
    *   **executor** (_concurrent.futures.Executor_) – The executor to register.
*   **Raises:** **TypeError** – If executor is not of type concurrent.futures.Executor

#### register\_indicator\_for\_bars(self, BarType bar\_type, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for bar updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_quote\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive quote tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_trade\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive trade tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** (_indicator_) – The indicator to register.

#### register\_warning\_event(self, type event) → void

Register the given event type for warning log levels.

*   **Parameters:** **event** (_type_) – The event class to register.

#### registered\_indicators

Return the registered indicators for the strategy.

*   **Return type:** list\[[Indicator](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)\]

#### request\_aggregated\_bars(self, list bar\_types, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool include\_external\_data=False, bool update\_subscriptions=False, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical aggregated Bar data for multiple bar types. The first bar is used to determine which market data type will be queried. This can either be quotes, trades or bars. If bars are queried, the first bar type needs to have a composite bar that is external (i.e. not internal/aggregated). This external bar type will be queried.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler. Any tick data used for aggregation is also forwarded to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_types** (_list_ _\[_[_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType) _\]_) – The list of bar types for the request. Composite bars can also be used and need to figure in the list after a BarType on which it depends.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data received (quote ticks, trade ticks or bars).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **include\_external\_data** (_bool_ _,_ _default False_) – If True, includes the queried external data in the response.
    *   **update\_subscriptions** (_bool_ _,_ _default False_) – If True, persists the aggregator of each bar\_type so it’s up to date for a subsequent market data subscription.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when requesting quote ticks for spread instruments.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **ValueError** – If bar\_types is empty.
    *   **TypeError** – If callback is not None and not of type Callable.
    *   **TypeError** – If bar\_types is empty or contains elements not of type BarType.

#### request\_bars(self, BarType bar\_type, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical Bar data.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of bars received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_data(self, DataType data\_type, ClientId client\_id, InstrumentId instrument\_id=None, datetime start=None, datetime end=None, int limit=0, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request custom data for the given data type from the given data client.

Once the response is received, the data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the request.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Cannot be None. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data points received.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instrument(self, InstrumentId instrument\_id, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request Instrument data for the given instrument ID.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instruments(self, Venue venue, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request all Instrument data for the given venue.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client:
        *   only\_last (default True) retains only the latest instrument record per instrument\_id, based on the most recent ts\_init.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_join(self, tuple request\_ids, datetime start, datetime end=None, ClientId client\_id=None, Venue venue=None, callback: Callable\[\[UUID4\], None\] | None = None, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request a join of multiple data requests.

This method creates a RequestJoin message that will coordinate multiple sub-requests and combine their results.

*   **Parameters:**
    *   **request\_ids** (_tuple_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_) – The tuple of request IDs to join.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID for the request.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue for the request.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters for the request.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If both client\_id and venue are both `None` (not enough routing info).
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_depth(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, int depth=10, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical OrderBookDepth10 snapshots.

Once the response is received, the order book depth data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book depths request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of depth snapshots received.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the returned order book data (default is 10).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – If the data catalog should be updated with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_snapshot(self, InstrumentId instrument\_id, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request an order book snapshot.

Once the response is received, the order book data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book snapshot request.
    *   **limit** (_int_ _,_ _optional_) – The limit on the depth of the order book snapshot.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_quote\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical QuoteTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the quote tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of quote ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_trade\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical TradeTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the trade tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of trade ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### run\_in\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Schedules the callable func to be executed as fn(\*args, \*\*kwargs).

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Returns:** The unique task identifier for the execution. This also corresponds to any future objects memory address.
*   **Return type:** [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)
*   **Raises:** **TypeError** – If func is not of type Callable.

#### save(self) → dict

Return the actor/strategy state dictionary to be saved.

Calls on\_save.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### spawn\_limit(self, Order primary, Quantity quantity, Price price, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool post\_only=False, bool reduce\_only=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, list tags=None, bool reduce\_primary=True) → [LimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.LimitOrder)

Spawn a new `LIMIT` order from the given primary order.

*   **Parameters:**
    *   **primary** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The primary order from which this order will spawn.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The spawned orders quantity (> 0). Must be less than primary.quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The spawned orders price.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The spawned orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The spawned order expiration (for `GTD` orders).
    *   **post\_only** (_bool_ _,_ _default False_) – If the spawned order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the spawned order carries the ‘reduce-only’ execution instruction.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the spawned order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **reduce\_primary** (_bool_ _,_ _default True_) – If the primary order quantity should be reduced by the given quantity.
*   **Return type:** [LimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.LimitOrder)
*   **Raises:**
    *   **ValueError** – If primary.exec\_algorithm\_id is not equal to self.id.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### spawn\_market(self, Order primary, Quantity quantity, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=False, list tags=None, bool reduce\_primary=True) → [MarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketOrder)

Spawn a new `MARKET` order from the given primary order.

*   **Parameters:**
    *   **primary** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The primary order from which this order will spawn.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The spawned orders quantity (> 0).
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The spawned orders time in force. Often not applicable for market orders.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the spawned order carries the ‘reduce-only’ execution instruction.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **reduce\_primary** (_bool_ _,_ _default True_) – If the primary order quantity should be reduced by the given quantity.
*   **Return type:** [MarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketOrder)
*   **Raises:**
    *   **ValueError** – If primary.exec\_algorithm\_id is not equal to self.id.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD`.

#### spawn\_market\_to\_limit(self, Order primary, Quantity quantity, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool reduce\_only=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, list tags=None, bool reduce\_primary=True) → [MarketToLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketToLimitOrder)

Spawn a new `MARKET_TO_LIMIT` order from the given primary order.

*   **Parameters:**
    *   **primary** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The primary order from which this order will spawn.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The spawned orders quantity (> 0). Must be less than primary.quantity.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The spawned orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The spawned order expiration (for `GTD` orders).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the spawned order carries the ‘reduce-only’ execution instruction.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the spawned order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **reduce\_primary** (_bool_ _,_ _default True_) – If the primary order quantity should be reduced by the given quantity.
*   **Return type:** [MarketToLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketToLimitOrder)
*   **Raises:**
    *   **ValueError** – If primary.exec\_algorithm\_id is not equal to self.id.
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### submit\_order(self, Order order) → void

Submit the given order (may be the primary or spawned order).

A SubmitOrder command will be created and sent to the RiskEngine.

If the client order ID is duplicate, then the order will be denied.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to submit.
    *   **parent\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The parent client order identifier. If provided then will be considered a child order of the parent.
*   **Raises:**
    *   **ValueError** – If order.status is not `INITIALIZED` or `RELEASED`.
    *   **ValueError** – If order.emulation\_trigger is not `NO_TRIGGER`.

#### WARNING

If a position\_id is passed and a position does not yet exist, then any position opened by the order will have this position ID assigned. This may not be what you intended.

Emulated orders cannot be sent from execution algorithms (intentionally constraining complexity).

#### subscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming Bar data for the given bar type.

Once subscribed, any matching bar data published on the message bus is forwarded to the on\_bar handler.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to data of the given data type.

Once subscribed, any matching data published on the message bus is forwarded to the on\_data handler.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then a Subscribe command will be sent to the corresponding data client.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming FundingRateUpdate data for the given instrument ID.

Once subscribed, any matching funding rate updates published on the message bus are forwarded to the on\_funding\_rate handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming IndexPriceUpdate data for the given instrument ID.

Once subscribed, any matching index price updates published on the message bus are forwarded to the on\_index\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given instrument ID.

Once subscribed, any matching instrument data published on the message bus is forwarded to the on\_instrument handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to close updates for the given instrument ID.

Once subscribed, any matching instrument close data published on the message bus is forwarded to the on\_instrument\_close handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to status updates for the given instrument ID.

Once subscribed, any matching instrument status data published on the message bus is forwarded to the on\_instrument\_status handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instruments(self, Venue venue, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given venue.

Once subscribed, any matching instrument data published on the message bus is forwarded the on\_instrument handler.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming MarkPriceUpdate data for the given instrument ID.

Once subscribed, any matching mark price updates published on the message bus are forwarded to the on\_mark\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Subscribe to an OrderBook at a specified interval for the given instrument ID.

Once subscribed, any matching order book updates published on the message bus are forwarded to the on\_order\_book handler.

The DataEngine will only maintain one order book for each instrument. Because of this - the level, depth and params for the stream will be set as per the last subscription request (this will also affect all subscribers).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If depth is negative (< 0).
    *   **ValueError** – If interval\_ms is not positive (> 0).

#### WARNING

Consider subscribing to order book deltas if you need intervals less than 100 milliseconds.

#### subscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, dict params=None) → void

Subscribe to the order book data stream, being a snapshot then deltas for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_deltas handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDeltas prior to being passed to the on\_order\_book\_deltas handler.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_depth(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, bool update\_catalog=False, dict params=None) → void

Subscribe to the order book depth stream for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_depth handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDepth prior to being passed to the on\_order\_book\_depth handler.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Subscribe to all order cancels for the given instrument ID.

Once subscribed, any matching order cancels published on the message bus are forwarded to the on\_order\_canceled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to cancels for.

#### subscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Subscribe to all order fills for the given instrument ID.

Once subscribed, any matching order fills published on the message bus are forwarded to the on\_order\_filled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to fills for.

#### subscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, dict params=None) → void

Subscribe to streaming QuoteTick data for the given instrument ID.

Once subscribed, any matching quote tick data published on the message bus is forwarded to the on\_quote\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_signal(self, str name='') → void

Subscribe to a specific signal by name, or to all signals if no name is provided.

Once subscribed, any matching signal data published on the message bus is forwarded to the on\_signal handler.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The name of the signal to subscribe to. If not provided or an empty string is passed, the subscription will include all signals. The signal name is case-insensitive and will be capitalized (e.g., ‘example’ becomes ‘SignalExample\*’).

#### subscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming TradeTick data for the given instrument ID.

Once subscribed, any matching trade tick data published on the message bus is forwarded to the on\_trade\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### to\_importable\_config(self) → [ImportableExecAlgorithmConfig](/docs/latest/api_reference/config#nautilus_trader.execution.config.ImportableExecAlgorithmConfig)

Returns an importable configuration for this execution algorithm.

*   **Return type:** [ImportableExecAlgorithmConfig](/docs/latest/api_reference/config#nautilus_trader.execution.config.ImportableExecAlgorithmConfig)

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, dict params=None) → void

Unsubscribe from data of the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then an Unsubscribe command will be sent to the data client.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from close updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from close updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from status updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instruments(self, Venue venue, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given venue.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Unsubscribe from an OrderBook at a specified interval for the given instrument ID.

The interval must match the previously subscribed interval.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book deltas stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_depth(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book depth stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Unsubscribe from all order cancels for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from cancels for.

#### unsubscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Unsubscribe from all order fills for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from fills for.

#### unsubscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool aggregate\_spread\_quotes=False, dict params=None) → void

Unsubscribe from streaming QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to unsubscribe from a spread quote aggregator. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### update\_synthetic(self, SyntheticInstrument synthetic) → void

Update the synthetic instrument in the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to update in the cache.
*   **Raises:** **KeyError** – If synthetic does not already exist in the cache.

## Class: ExecutionClient

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

ExecutionClient(ClientId client\_id, Venue venue: Venue | None, OmsType oms\_type, AccountType account\_type, Currency base\_currency: Currency | None, MessageBus msgbus, Cache cache, Clock clock, config: NautilusConfig | None = None)

The base class for all execution clients.

*   **Parameters:**
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The client ID.
    *   **venue** (Venue or `None`) – The client venue. If multi-venue then can be `None`.
    *   **oms\_type** (_OmsType_) – The venues order management system type.
    *   **account\_type** (_AccountType_) – The account type for the client.
    *   **base\_currency** (Currency or `None`) – The account base currency. Use `None` for multi-currency accounts.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the client.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the client.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the client.
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:**
    *   **ValueError** – If client\_id is not equal to account\_id.get\_issuer().
    *   **ValueError** – If oms\_type is `UNSPECIFIED` (must be specified).

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### account\_id

The clients account ID.

*   **Returns:** AccountId or `None`

#### account\_type

The clients account type.

*   **Returns:** AccountType

#### base\_currency

The clients account base currency (None for multi-currency accounts).

*   **Returns:** Currency or `None`

#### batch\_cancel\_orders(self, BatchCancelOrders command) → void

Batch cancel orders for the instrument ID contained in the given command.

*   **Parameters:** **command** ([_BatchCancelOrders_](#nautilus_trader.execution.messages.BatchCancelOrders)) – The command to execute.

#### cancel\_all\_orders(self, CancelAllOrders command) → void

Cancel all orders for the instrument ID contained in the given command.

*   **Parameters:** **command** ([_CancelAllOrders_](#nautilus_trader.execution.messages.CancelAllOrders)) – The command to execute.

#### cancel\_order(self, CancelOrder command) → void

Cancel the order with the client order ID contained in the given command.

*   **Parameters:** **command** ([_CancelOrder_](#nautilus_trader.execution.messages.CancelOrder)) – The command to execute.

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### generate\_account\_state(self, list balances, list margins, bool reported, uint64\_t ts\_event, dict info=None) → void

Generate an AccountState event and publish on the message bus.

*   **Parameters:**
    *   **balances** (_list_ _\[_[_AccountBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.AccountBalance) _\]_) – The account balances.
    *   **margins** (_list_ _\[_[_MarginBalance_](/docs/latest/api_reference/model/#nautilus_trader.model.MarginBalance) _\]_) – The margin balances.
    *   **reported** (_bool_) – If the balances are reported directly from the exchange.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the account state event occurred.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The additional implementation specific account information.

#### generate\_order\_accepted(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderAccepted event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order accepted event occurred.

#### generate\_order\_cancel\_rejected(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, str reason, uint64\_t ts\_event) → void

Generate an OrderCancelRejected event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **reason** (_str_) – The order cancel rejected reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order cancel rejected event occurred.

#### generate\_order\_canceled(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderCanceled event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when order canceled event occurred.

#### generate\_order\_denied(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, str reason, uint64\_t ts\_event) → void

Generate an OrderDenied event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **reason** (_str_) – The order denied reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order denied event occurred.

#### generate\_order\_expired(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderExpired event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order expired event occurred.

#### generate\_order\_filled(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, PositionId venue\_position\_id: PositionId | None, TradeId trade\_id, OrderSide order\_side, OrderType order\_type, Quantity last\_qty, Price last\_px, Currency quote\_currency, Money commission, LiquiditySide liquidity\_side, uint64\_t ts\_event, dict info=None) → void

Generate an OrderFilled event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The trade ID.
    *   **venue\_position\_id** (PositionId or `None`) – The venue position ID associated with the order. If the trading venue has assigned a position ID / ticket then pass that here, otherwise pass `None` and the execution engine OMS will handle position ID resolution.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The execution order side.
    *   **order\_type** (_OrderType_) – The execution order type.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The fill quantity for this execution.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The fill price for this execution (not average price).
    *   **quote\_currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency of the price.
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The fill commission.
    *   **liquidity\_side** (LiquiditySide {`NO_LIQUIDITY_SIDE`, `MAKER`, `TAKER`}) – The execution liquidity side.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order filled event occurred.
    *   **info** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – The additional fill information.

#### generate\_order\_modify\_rejected(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, str reason, uint64\_t ts\_event) → void

Generate an OrderModifyRejected event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **reason** (_str_) – The order update rejected reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order update rejection event occurred.

#### generate\_order\_rejected(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, str reason, uint64\_t ts\_event, bool due\_post\_only=False) → void

Generate an OrderRejected event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **reason** (_datetime_) – The order rejected reason.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order rejected event occurred.
    *   **due\_post\_only** (_bool_ _,_ _default False_) – If the order was rejected because it was post-only and would execute immediately as a taker.

#### generate\_order\_submitted(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, uint64\_t ts\_event) → void

Generate an OrderSubmitted event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order submitted event occurred.

#### generate\_order\_triggered(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, uint64\_t ts\_event) → void

Generate an OrderTriggered event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order triggered event occurred.

#### generate\_order\_updated(self, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id, Quantity quantity, Price price, Price trigger\_price, uint64\_t ts\_event, bool venue\_order\_id\_modified=False) → void

Generate an OrderUpdated event and send it to the ExecutionEngine.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the event.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The venue order ID (assigned by the venue).
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders current quantity.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders current price.
    *   **trigger\_price** (Price or `None`) – The orders current trigger price.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the order update event occurred.
    *   **venue\_order\_id\_modified** (_bool_) – If the ID was modified for this event.

#### get\_account(self) → Account

Return the account for the client (if registered).

*   **Return type:** Account or `None`

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_connected

If the client is connected.

*   **Returns:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### modify\_order(self, ModifyOrder command) → void

Modify the order with parameters contained in the command.

*   **Parameters:** **command** ([_ModifyOrder_](#nautilus_trader.execution.messages.ModifyOrder)) – The command to execute.

#### oms\_type

The venues order management system type.

*   **Returns:** OmsType

#### query\_account(self, QueryAccount command) → void

Query the account specified by the command which will generate an AccountState event.

*   **Parameters:** **command** ([_QueryAccount_](#nautilus_trader.execution.messages.QueryAccount)) – The command to execute.

#### query\_order(self, QueryOrder command) → void

Initiate a reconciliation for the queried order which will generate an OrderStatusReport.

*   **Parameters:** **command** ([_QueryOrder_](#nautilus_trader.execution.messages.QueryOrder)) – The command to execute.

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### submit\_order(self, SubmitOrder command) → void

Submit the order contained in the given command for execution.

*   **Parameters:** **command** ([_SubmitOrder_](#nautilus_trader.execution.messages.SubmitOrder)) – The command to execute.

#### submit\_order\_list(self, SubmitOrderList command) → void

Submit the order list contained in the given command for execution.

*   **Parameters:** **command** ([_SubmitOrderList_](#nautilus_trader.execution.messages.SubmitOrderList)) – The command to execute.

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### venue

The clients venue ID (if not a routing client).

*   **Returns:** Venue or `None`

## Class: OrderEmulator

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

OrderEmulator(PortfolioFacade portfolio, MessageBus msgbus, Cache cache, Clock clock, config: OrderEmulatorConfig | None = None)

Provides order emulation for specified trigger types.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the order emulator.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the order emulator.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the order emulator.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the order emulator.
    *   **config** ([_OrderEmulatorConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.OrderEmulatorConfig) _,_ _optional_) – The configuration for the order emulator.

#### active\_task\_ids(self) → list

Return the active task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the created synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add to the cache.
*   **Raises:** **KeyError** – If synthetic is already in the cache.

#### cache

The read-only cache for the actor.

*   **Returns:** CacheFacade

#### cancel\_all\_tasks(self) → void

Cancel all queued and active tasks.

#### cancel\_task(self, task\_id: [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) → void

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) – The task identifier.

#### clock

The actors clock.

*   **Returns:** Clock

#### command\_count

The total count of commands received by the emulator.

*   **Returns:** int

#### config

The actors configuration.

*   **Returns:** NautilusConfig

#### create\_matching\_core(self, InstrumentId instrument\_id, Price price\_increment) → [MatchingCore](#nautilus_trader.execution.matching_core.MatchingCore)

Create an internal matching core for the given instrument.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the matching core.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size) for the matching core.
*   **Return type:** [MatchingCore](#nautilus_trader.execution.matching_core.MatchingCore)
*   **Raises:** **KeyError** – If a matching core for the given instrument\_id already exists.

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_warning\_event(self, type event) → void

Deregister the given event type from warning log levels.

*   **Parameters:** **event** (_type_) – The event class to deregister.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### event\_count

The total count of events received by the emulator.

*   **Returns:** int

#### execute(self, TradingCommand command) → void

Execute the given command.

*   **Parameters:** **command** ([_TradingCommand_](#nautilus_trader.execution.messages.TradingCommand)) – The command to execute.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### get\_matching\_core(self, InstrumentId instrument\_id) → [MatchingCore](#nautilus_trader.execution.matching_core.MatchingCore) | None

Return the emulators matching core for the given instrument ID.

*   **Return type:** MatchingCore or `None`

#### get\_submit\_order\_commands(self) → dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [SubmitOrder](#nautilus_trader.execution.messages.SubmitOrder)\]

Return the emulators cached submit order commands.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [SubmitOrder](#nautilus_trader.execution.messages.SubmitOrder)\]

#### greeks

The read-only greeks calculator for the actor.

*   **Returns:** GreeksCalculator

#### handle\_bar(self, Bar bar, bool historical=False) → void

Handle the given bar data.

If state is `RUNNING` then passes to on\_bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_data(self, Data data) → void

Handle the given data.

If state is `RUNNING` then passes to on\_data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_event(self, Event event) → void

Handle the given event.

If state is `RUNNING` then passes to on\_event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Handle the given funding rate update.

If state is `RUNNING` then passes to on\_funding\_rate.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_bar(self, Bar bar) → void

#### handle\_historical\_data(self, data) → void

Handle the given historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_historical\_order\_book\_depth(self, OrderBookDepth10 depth) → void

#### handle\_historical\_quote\_tick(self, QuoteTick tick) → void

#### handle\_historical\_trade\_tick(self, TradeTick tick) → void

#### handle\_index\_price(self, IndexPriceUpdate index\_price) → void

Handle the given index price update.

If state is `RUNNING` then passes to on\_index\_price.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument(self, Instrument instrument) → void

Handle the given instrument.

Passes to on\_instrument if state is `RUNNING`.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_close(self, InstrumentClose update) → void

Handle the given instrument close update.

If state is `RUNNING` then passes to on\_instrument\_close.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_instrument\_status(self, InstrumentStatus data) → void

Handle the given instrument status update.

If state is `RUNNING` then passes to on\_instrument\_status.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The status update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Handle the given mark price update.

If state is `RUNNING` then passes to on\_mark\_price.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book(self, OrderBook order\_book) → void

Handle the given order book.

Passes to on\_order\_book if state is `RUNNING`.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_deltas(self, deltas) → void

Handle the given order book deltas.

Passes to on\_order\_book\_deltas if state is `RUNNING`. The deltas will be nautilus\_pyo3.OrderBookDeltas if the pyo3\_conversion flag was set for the subscription.

*   **Parameters:** **deltas** ([_OrderBookDeltas_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDeltas) _or_ _nautilus\_pyo3.OrderBookDeltas_) – The order book deltas received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_order\_book\_depth(self, OrderBookDepth10 depth, bool historical=False) → void

Handle the given order book depth

Passes to on\_order\_book\_depth if state is `RUNNING`.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_quote\_tick(self, QuoteTick tick, bool historical=False) → void

Handle the given quote tick.

If state is `RUNNING` then passes to on\_quote\_tick.

*   **Parameters:** **tick** ([_QuoteTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.QuoteTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_signal(self, Data signal) → void

Handle the given signal.

If state is `RUNNING` then passes to on\_signal.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### handle\_trade\_tick(self, TradeTick tick, bool historical=False) → void

Handle the given trade tick.

If state is `RUNNING` then passes to on\_trade\_tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### has\_active\_tasks(self) → bool

Return a value indicating whether there are any active tasks.

*   **Return type:** bool

#### has\_any\_tasks(self) → bool

Return a value indicating whether there are any queued OR active tasks.

*   **Return type:** bool

#### has\_pending\_requests(self) → bool

Return whether the actor is pending processing for any requests.

*   **Returns:** True if any requests are pending, else False.
*   **Return type:** bool

#### has\_queued\_tasks(self) → bool

Return a value indicating whether there are any queued tasks.

*   **Return type:** bool

#### id

The components ID.

*   **Returns:** ComponentId

#### indicators\_initialized(self) → bool

Return a value indicating whether all indicators are initialized.

*   **Returns:** True if all initialized, else False
*   **Return type:** bool

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_pending\_request(self, UUID4 request\_id) → bool

Return whether the request for the given identifier is pending processing.

*   **Parameters:** **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID to check.
*   **Returns:** True if request is pending, else False.
*   **Return type:** bool

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### load(self, dict state) → void

Load the actor/strategy state from the give state dictionary.

Calls on\_load and passes the state.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### log

The actors logger.

*   **Returns:** Logger

#### msgbus

The message bus for the actor (if registered).

*   **Returns:** MessageBus or `None`

#### on\_bar(self, Bar bar) → void

Actions to be performed when running and receives a bar.

*   **Parameters:** **bar** ([_Bar_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.Bar)) – The bar received.

#### WARNING

System method (not intended to be called by user code).

#### on\_data(self, data) → void

Actions to be performed when running and receives data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_degrade(self) → void

Actions to be performed on degrade.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_dispose(self) → void

#### on\_event(self, Event event) → void

Handle the given event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The received event to handle.

#### on\_fault(self) → void

Actions to be performed on fault.

Cleanup any resources used by the actor here.

#### WARNING

System method (not intended to be called by user code).

Should be overridden in the actor implementation.

#### on\_funding\_rate(self, FundingRateUpdate funding\_rate) → void

Actions to be performed when running and receives a funding rate update.

*   **Parameters:** **funding\_rate** ([_FundingRateUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.FundingRateUpdate)) – The funding rate update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_historical\_data(self, data) → void

Actions to be performed when running and receives historical data.

*   **Parameters:** **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The historical data received.

#### WARNING

System method (not intended to be called by user code).

#### on\_index\_price(self, IndexPriceUpdate index\_price) → void

Actions to be performed when running and receives an index price update.

*   **Parameters:** **index\_price** ([_IndexPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.IndexPriceUpdate)) – The index price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument(self, Instrument instrument) → void

Actions to be performed when running and receives an instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_close(self, InstrumentClose update) → void

Actions to be performed when running and receives an instrument close update.

*   **Parameters:** **update** ([_InstrumentClose_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentClose)) – The instrument close received.

#### WARNING

System method (not intended to be called by user code).

#### on\_instrument\_status(self, InstrumentStatus data) → void

Actions to be performed when running and receives an instrument status update.

*   **Parameters:** **data** ([_InstrumentStatus_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.InstrumentStatus)) – The instrument status update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_load(self, dict state) → void

Actions to be performed when the actor state is loaded.

Saved state values will be contained in the give state dictionary.

*   **Parameters:** **state** (_dict_ \*\[\*_str_ _,_ _bytes_ _\]_) – The strategy state to load.

#### WARNING

System method (not intended to be called by user code).

#### on\_mark\_price(self, MarkPriceUpdate mark\_price) → void

Actions to be performed when running and receives a mark price update.

*   **Parameters:** **mark\_price** ([_MarkPriceUpdate_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.MarkPriceUpdate)) – The mark price update received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book(self, OrderBook order\_book) → void

Actions to be performed when running and receives an order book.

*   **Parameters:** **order\_book** ([_OrderBook_](/docs/latest/api_reference/model/book#nautilus_trader.model.book.OrderBook)) – The order book received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_book\_deltas(self, deltas) → void

#### on\_order\_book\_depth(self, depth) → void

Actions to be performed when running and receives an order book depth.

*   **Parameters:** **depth** ([_OrderBookDepth10_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.OrderBookDepth10)) – The order book depth received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_canceled(self, OrderCanceled event) → void

Actions to be performed when running and receives an order canceled event.

*   **Parameters:** **event** ([_OrderCanceled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderCanceled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_order\_filled(self, OrderFilled event) → void

Actions to be performed when running and receives an order filled event.

*   **Parameters:** **event** ([_OrderFilled_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderFilled)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### on\_quote\_tick(self, QuoteTick tick) → void

#### on\_reset(self) → void

#### on\_resume(self) → void

Actions to be performed on resume.

#### WARNING

System method (not intended to be called by user code).

#### on\_save(self) → dict

Actions to be performed when the actor state is saved.

Create and return a state dictionary of values to be saved.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

System method (not intended to be called by user code).

#### on\_signal(self, signal) → void

Actions to be performed when running and receives signal data.

*   **Parameters:** **signal** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The signal received.

#### WARNING

System method (not intended to be called by user code).

#### on\_start(self) → void

#### on\_stop(self) → void

#### on\_trade\_tick(self, TradeTick tick) → void

#### pending\_requests(self) → set

Return the request IDs which are currently pending processing.

*   **Return type:** set\[[UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)\]

#### portfolio

The read-only portfolio for the actor.

*   **Returns:** PortfolioFacade

#### publish\_data(self, DataType data\_type, Data data) → void

Publish the given data to the message bus.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type being published.
    *   **data** ([_Data_](/docs/latest/api_reference/core#nautilus_trader.core.Data)) – The data to publish.

#### publish\_signal(self, str name, value, uint64\_t ts\_event=0) → void

Publish the given value as a signal to the message bus.

*   **Parameters:**
    *   **name** (_str_) – The name of the signal being published. The signal name will be converted to title case, with each word capitalized (e.g., ‘example’ becomes ‘SignalExample’).
    *   **value** (_object_) – The signal data to publish.
    *   **ts\_event** (_uint64\_t_ _,_ _optional_) – UNIX timestamp (nanoseconds) when the signal event occurred. If `None` then will timestamp current time.

#### queue\_for\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Queues the callable func to be executed as fn(\*args, \*\*kwargs) sequentially.

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Raises:** **TypeError** – If func is not of type Callable.

#### queued\_task\_ids(self) → list

Return the queued task identifiers.

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the actor.

#### WARNING

System method (not intended to be called by user code).

#### register\_executor(self, loop: asyncio.AbstractEventLoop, executor: Executor) → void

Register the given Executor for the actor.

*   **Parameters:**
    *   **loop** (_asyncio.AbstractEventLoop_) – The event loop of the application.
    *   **executor** (_concurrent.futures.Executor_) – The executor to register.
*   **Raises:** **TypeError** – If executor is not of type concurrent.futures.Executor

#### register\_indicator\_for\_bars(self, BarType bar\_type, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for bar updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_quote\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive quote tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** ([_Indicator_](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)) – The indicator to register.

#### register\_indicator\_for\_trade\_ticks(self, InstrumentId instrument\_id, Indicator indicator) → void

Register the given indicator with the actor/strategy to receive trade tick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for tick updates.
    *   **indicator** (_indicator_) – The indicator to register.

#### register\_warning\_event(self, type event) → void

Register the given event type for warning log levels.

*   **Parameters:** **event** (_type_) – The event class to register.

#### registered\_indicators

Return the registered indicators for the strategy.

*   **Return type:** list\[[Indicator](/docs/latest/api_reference/indicators#nautilus_trader.indicators.Indicator)\]

#### request\_aggregated\_bars(self, list bar\_types, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool include\_external\_data=False, bool update\_subscriptions=False, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical aggregated Bar data for multiple bar types. The first bar is used to determine which market data type will be queried. This can either be quotes, trades or bars. If bars are queried, the first bar type needs to have a composite bar that is external (i.e. not internal/aggregated). This external bar type will be queried.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler. Any tick data used for aggregation is also forwarded to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_types** (_list_ _\[_[_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType) _\]_) – The list of bar types for the request. Composite bars can also be used and need to figure in the list after a BarType on which it depends.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data received (quote ticks, trade ticks or bars).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **include\_external\_data** (_bool_ _,_ _default False_) – If True, includes the queried external data in the response.
    *   **update\_subscriptions** (_bool_ _,_ _default False_) – If True, persists the aggregator of each bar\_type so it’s up to date for a subsequent market data subscription.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when requesting quote ticks for spread instruments.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **ValueError** – If bar\_types is empty.
    *   **TypeError** – If callback is not None and not of type Callable.
    *   **TypeError** – If bar\_types is empty or contains elements not of type BarType.

#### request\_bars(self, BarType bar\_type, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical Bar data.

If end is `None` then will request up to the most recent data.

Once the response is received, the bar data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of bars received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_data(self, DataType data\_type, ClientId client\_id, InstrumentId instrument\_id=None, datetime start=None, datetime end=None, int limit=0, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request custom data for the given data type from the given data client.

Once the response is received, the data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type for the request.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The data client ID.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Cannot be None. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of data points received.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instrument(self, InstrumentId instrument\_id, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request Instrument data for the given instrument ID.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_instruments(self, Venue venue, datetime start=None, datetime end=None, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request all Instrument data for the given venue.

If end is `None` then will request up to the most recent data.

Once the response is received, the instrument data is forwarded from the message bus to the on\_instrument handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the request.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client:
        *   only\_last (default True) retains only the latest instrument record per instrument\_id, based on the most recent ts\_init.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If start is not None and > current timestamp (now).
    *   **ValueError** – If end is not None and > current timestamp (now).
    *   **ValueError** – If start and end are not None and start is >= end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_join(self, tuple request\_ids, datetime start, datetime end=None, ClientId client\_id=None, Venue venue=None, callback: Callable\[\[UUID4\], None\] | None = None, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request a join of multiple data requests.

This method creates a RequestJoin message that will coordinate multiple sub-requests and combine their results.

*   **Parameters:**
    *   **request\_ids** (_tuple_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_) – The tuple of request IDs to join.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID for the request.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue for the request.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters for the request.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If both client\_id and venue are both `None` (not enough routing info).
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_depth(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, int depth=10, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical OrderBookDepth10 snapshots.

Once the response is received, the order book depth data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book depths request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of depth snapshots received.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the returned order book data (default is 10).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – If the data catalog should be updated with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_order\_book\_snapshot(self, InstrumentId instrument\_id, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request an order book snapshot.

Once the response is received, the order book data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the order book snapshot request.
    *   **limit** (_int_ _,_ _optional_) – The limit on the depth of the order book snapshot.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If None, it will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **ValueError** – If the instrument\_id is None.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_quote\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical QuoteTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the quote tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of quote ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### request\_trade\_ticks(self, InstrumentId instrument\_id, datetime start, datetime end=None, int limit=0, ClientId client\_id=None, callback: Callable\[\[UUID4\], None\] | None = None, bool update\_catalog=False, bool join\_request=False, UUID4 request\_id=None, dict params=None) → [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

Request historical TradeTick data.

If end is `None` then will request up to the most recent data.

Once the response is received, the trade tick data is forwarded from the message bus to the on\_historical\_data handler.

If the request fails, then an error is logged.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID for the request.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range. Should be left-inclusive (start <= value), but inclusiveness is not currently guaranteed.
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. If None then will be replaced with the current UTC time. Should be right-inclusive (value <= end), but inclusiveness is not currently guaranteed.
    *   **limit** (_int_ _,_ _optional_) – The limit on the amount of trade ticks received.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **callback** (_Callable_ _\[_ _\[_[_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The registered callback, to be called with the request ID when the response has completed processing.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data.
    *   **join\_request** (_bool_ _,_ _optional_ _,_ _default to False_) – If a request should be joined and sorted with another one by using request\_join.
    *   **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The UUID to use for the request ID. If None, a new UUID will be generated.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Returns:** The request\_id for the request.
*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Raises:**
    *   **TypeError** – If start is None.
    *   **ValueError** – If start is > current timestamp (now).
    *   **ValueError** – If end is > current timestamp (now).
    *   **ValueError** – If start is > end.
    *   **TypeError** – If callback is not None and not of type Callable.

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### run\_in\_executor(self, func: Callable\[..., Any\], tuple args=None, dict kwargs=None)

Schedules the callable func to be executed as fn(\*args, \*\*kwargs).

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Returns:** The unique task identifier for the execution. This also corresponds to any future objects memory address.
*   **Return type:** [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)
*   **Raises:** **TypeError** – If func is not of type Callable.

#### save(self) → dict

Return the actor/strategy state dictionary to be saved.

Calls on\_save.

*   **Returns:** The strategy state to save.
*   **Return type:** dict\[str, bytes\]

#### WARNING

Exceptions raised will be caught, logged, and reraised.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### subscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming Bar data for the given bar type.

Once subscribed, any matching bar data published on the message bus is forwarded to the on\_bar handler.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to data of the given data type.

Once subscribed, any matching data published on the message bus is forwarded to the on\_data handler.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then a Subscribe command will be sent to the corresponding data client.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming FundingRateUpdate data for the given instrument ID.

Once subscribed, any matching funding rate updates published on the message bus are forwarded to the on\_funding\_rate handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming IndexPriceUpdate data for the given instrument ID.

Once subscribed, any matching index price updates published on the message bus are forwarded to the on\_index\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given instrument ID.

Once subscribed, any matching instrument data published on the message bus is forwarded to the on\_instrument handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to close updates for the given instrument ID.

Once subscribed, any matching instrument close data published on the message bus is forwarded to the on\_instrument\_close handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to status updates for the given instrument ID.

Once subscribed, any matching instrument status data published on the message bus is forwarded to the on\_instrument\_status handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_instruments(self, Venue venue, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to update Instrument data for the given venue.

Once subscribed, any matching instrument data published on the message bus is forwarded the on\_instrument handler.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Subscribe to streaming MarkPriceUpdate data for the given instrument ID.

Once subscribed, any matching mark price updates published on the message bus are forwarded to the on\_mark\_price handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Subscribe to an OrderBook at a specified interval for the given instrument ID.

Once subscribed, any matching order book updates published on the message bus are forwarded to the on\_order\_book handler.

The DataEngine will only maintain one order book for each instrument. Because of this - the level, depth and params for the stream will be set as per the last subscription request (this will also affect all subscribers).

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If depth is negative (< 0).
    *   **ValueError** – If interval\_ms is not positive (> 0).

#### WARNING

Consider subscribing to order book deltas if you need intervals less than 100 milliseconds.

#### subscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, dict params=None) → void

Subscribe to the order book data stream, being a snapshot then deltas for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_deltas handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **depth** (_int_ _,_ _optional_) – The maximum depth for the order book. A depth of 0 is maximum depth.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDeltas prior to being passed to the on\_order\_book\_deltas handler.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_book\_depth(self, InstrumentId instrument\_id, BookType book\_type=BookType.L2\_MBP, int depth=0, ClientId client\_id=None, bool managed=True, bool pyo3\_conversion=False, bool update\_catalog=False, dict params=None) → void

Subscribe to the order book depth stream for the given instrument ID.

Once subscribed, any matching order book data published on the message bus is forwarded to the on\_order\_book\_depth handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument ID to subscribe to.
    *   **book\_type** (BookType {`L1_MBP`, `L2_MBP`, `L3_MBO`}) – The order book type.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **managed** (_bool_ _,_ _default True_) – If an order book should be managed by the data engine based on the subscribed feed.
    *   **pyo3\_conversion** (_bool_ _,_ _default False_) – If received deltas should be converted to nautilus\_pyo3.OrderBookDepth prior to being passed to the on\_order\_book\_depth handler.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Subscribe to all order cancels for the given instrument ID.

Once subscribed, any matching order cancels published on the message bus are forwarded to the on\_order\_canceled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to cancels for.

#### subscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Subscribe to all order fills for the given instrument ID.

Once subscribed, any matching order fills published on the message bus are forwarded to the on\_order\_filled handler.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to fills for.

#### subscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, bool aggregate\_spread\_quotes=False, dict params=None) → void

Subscribe to streaming QuoteTick data for the given instrument ID.

Once subscribed, any matching quote tick data published on the message bus is forwarded to the on\_quote\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to activate a spread quote aggregator from leg quotes. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribe\_signal(self, str name='') → void

Subscribe to a specific signal by name, or to all signals if no name is provided.

Once subscribed, any matching signal data published on the message bus is forwarded to the on\_signal handler.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The name of the signal to subscribe to. If not provided or an empty string is passed, the subscription will include all signals. The signal name is case-insensitive and will be capitalized (e.g., ‘example’ becomes ‘SignalExample\*’).

#### subscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool update\_catalog=False, dict params=None) → void

Subscribe to streaming TradeTick data for the given instrument ID.

Once subscribed, any matching trade tick data published on the message bus is forwarded to the on\_trade\_tick handler.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **update\_catalog** (_bool_ _,_ _default False_) – Whether to update a catalog with the received data. Only useful when downloading data during a backtest.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### subscribed\_quotes

list\[InstrumentId\]

Return the subscribed quote feeds for the emulator.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]
*   **Type:** OrderEmulator.subscribed\_quotes

#### subscribed\_trades

list\[InstrumentId\]

Return the subscribed trade feeds for the emulator.

*   **Return type:** list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]
*   **Type:** OrderEmulator.subscribed\_trades

#### to\_importable\_config(self) → [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)

Returns an importable configuration for this actor.

*   **Return type:** [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

#### unsubscribe\_bars(self, BarType bar\_type, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming Bar data for the given bar type.

*   **Parameters:**
    *   **bar\_type** ([_BarType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.BarType)) – The bar type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_data(self, DataType data\_type, ClientId client\_id=None, InstrumentId instrument\_id=None, dict params=None) → void

Unsubscribe from data of the given data type.

*   **Parameters:**
    *   **data\_type** ([_DataType_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.DataType)) – The data type to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The data client ID. If supplied then an Unsubscribe command will be sent to the data client.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_funding\_rates(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming FundingRateUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_index\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming IndexPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_close(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from close updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from close updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instrument\_status(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from status updates for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from status updates for.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_instruments(self, Venue venue, ClientId client\_id=None, dict params=None) → void

Unsubscribe from update Instrument data for the given venue.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the subscription.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_mark\_prices(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming MarkPriceUpdate data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_at\_interval(self, InstrumentId instrument\_id, int interval\_ms=1000, ClientId client\_id=None, dict params=None) → void

Unsubscribe from an OrderBook at a specified interval for the given instrument ID.

The interval must match the previously subscribed interval.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **interval\_ms** (_int_ _,_ _default 1000_) – The order book snapshot interval (milliseconds).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_deltas(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book deltas stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_book\_depth(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe the order book depth stream for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The order book instrument to subscribe to.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_order\_cancels(self, InstrumentId instrument\_id) → void

Unsubscribe from all order cancels for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from cancels for.

#### unsubscribe\_order\_fills(self, InstrumentId instrument\_id) → void

Unsubscribe from all order fills for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument to unsubscribe from fills for.

#### unsubscribe\_quote\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, bool aggregate\_spread\_quotes=False, dict params=None) → void

Unsubscribe from streaming QuoteTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **aggregate\_spread\_quotes** (_bool_ _,_ _default False_) – Whether to unsubscribe from a spread quote aggregator. Only applicable when the instrument\_id is a spread instrument.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### unsubscribe\_trade\_ticks(self, InstrumentId instrument\_id, ClientId client\_id=None, dict params=None) → void

Unsubscribe from streaming TradeTick data for the given instrument ID.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The tick instrument ID to unsubscribe from.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### update\_synthetic(self, SyntheticInstrument synthetic) → void

Update the synthetic instrument in the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to update in the cache.
*   **Raises:** **KeyError** – If synthetic does not already exist in the cache.

The ExecutionEngine is the central component of the entire execution stack.

The execution engines primary responsibility is to orchestrate interactions between the ExecutionClient instances, and the rest of the platform. This includes sending commands to, and receiving events from, the trading venue endpoints via its registered execution clients.

The engine employs a simple fan-in fan-out messaging pattern to execute TradingCommand messages and OrderEvent messages.

Alternative implementations can be written on top of the generic engine - which just need to override the execute and process methods.

## Class: ExecutionEngine

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

ExecutionEngine(MessageBus msgbus, Cache cache, Clock clock, config: ExecEngineConfig | None = None) -> None

Provides a high-performance execution engine for the management of many ExecutionClient instances, and the asynchronous ingest and distribution of trading commands and events.

*   **Parameters:**
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the engine.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the engine.
    *   **config** ([_ExecEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.execution.config.ExecEngineConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type ExecEngineConfig.

#### allow\_overfills

If order fills exceeding order quantity are allowed (logs warning instead of raising).

*   **Returns:** bool

#### check\_connected(self) → bool

Check all of the engines clients are connected.

*   **Returns:** True if all clients connected, else False.
*   **Return type:** bool

#### check\_disconnected(self) → bool

Check all of the engines clients are disconnected.

*   **Returns:** True if all clients disconnected, else False.
*   **Return type:** bool

#### check\_integrity(self) → bool

Check integrity of data within the cache and clients.

*   **Returns:** True if checks pass, else False.
*   **Return type:** bool

#### check\_residuals(self) → bool

Check for any residual open state and log warnings if found.

‘Open state’ is considered to be open orders and open positions.

*   **Returns:** True if residuals exist, else False.
*   **Return type:** bool

#### command\_count

The total count of commands received by the engine.

*   **Returns:** int

#### connect(self) → None

Connect the engine by calling connect on all registered clients.

#### convert\_quote\_qty\_to\_base

If quote-denominated order quantities should be converted to base units before submission.

*   **Returns:** bool

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

#### default\_client

ClientId | None

Return the default execution client registered with the engine.

*   **Return type:** ClientId or `None`
*   **Type:** ExecutionEngine.default\_client

#### degrade(self) → void

Degrade the component.

While executing on\_degrade() any exception will be logged and reraised, then the component will remain in a `DEGRADING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### deregister\_client(self, ExecutionClient client) → void

Deregister the given execution client from the execution engine.

*   **Parameters:** **client** ([_ExecutionClient_](#nautilus_trader.execution.client.ExecutionClient)) – The execution client to deregister.
*   **Raises:** **ValueError** – If client is not registered with the execution engine.

#### disconnect(self) → None

Disconnect the engine by calling disconnect on all registered clients.

#### dispose(self) → void

Dispose of the component.

While executing on\_dispose() any exception will be logged and reraised, then the component will remain in a `DISPOSING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### event\_count

The total count of events received by the engine.

*   **Returns:** int

#### execute(self, Command command) → void

Execute the given command.

*   **Parameters:** **command** ([_Command_](/docs/latest/api_reference/core#nautilus_trader.core.Command)) – The command to execute.

#### fault(self) → void

Fault the component.

Calling this method multiple times has the same effect as calling it once (it is idempotent). Once called, it cannot be reversed, and no other methods should be called on this instance.

While executing on\_fault() any exception will be logged and reraised, then the component will remain in a `FAULTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### flush\_db(self) → void

Flush the execution database which permanently removes all persisted data.

#### WARNING

Permanent data loss.

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### get\_clients\_for\_orders(self, list orders) → set

Get all execution clients corresponding to the given orders.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders to locate associated execution clients for.
*   **Return type:** set\[[ExecutionClient](#nautilus_trader.execution.client.ExecutionClient)\]

#### get\_external\_client\_ids(self) → set

Returns the configured external client order IDs.

*   **Return type:** set\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]

#### get\_external\_order\_claim(self, InstrumentId instrument\_id) → [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)

Get any external order claim for the given instrument ID.

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the claim.
*   **Return type:** StrategyId or `None`

#### get\_external\_order\_claims\_instruments(self) → set

Get all instrument IDs registered for external order claims.

*   **Return type:** set\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\]

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_degraded

bool

Return whether the current component state is `DEGRADED`.

*   **Return type:** bool
*   **Type:** Component.is\_degraded

#### is\_disposed

bool

Return whether the current component state is `DISPOSED`.

*   **Return type:** bool
*   **Type:** Component.is\_disposed

#### is\_faulted

bool

Return whether the current component state is `FAULTED`.

*   **Return type:** bool
*   **Type:** Component.is\_faulted

#### is\_initialized

bool

Return whether the component has been initialized (component.state >= `INITIALIZED`).

*   **Return type:** bool
*   **Type:** Component.is\_initialized

#### is\_running

bool

Return whether the current component state is `RUNNING`.

*   **Return type:** bool
*   **Type:** Component.is\_running

#### is\_stopped

bool

Return whether the current component state is `STOPPED`.

*   **Return type:** bool
*   **Type:** Component.is\_stopped

#### load\_cache(self) → void

Load the cache up from the execution database.

#### manage\_own\_order\_books

If the execution engine should maintain own order books based on commands and events.

*   **Returns:** bool

#### position\_id\_count(self, StrategyId strategy\_id) → int

The position ID count for the given strategy ID.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the position count.
*   **Return type:** int

#### process(self, OrderEvent event) → void

Process the given order event.

*   **Parameters:** **event** ([_OrderEvent_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderEvent)) – The order event to process.

#### reconcile\_execution\_mass\_status(self, report: [ExecutionMassStatus](#nautilus_trader.execution.reports.ExecutionMassStatus)) → None

Reconcile the given execution mass status report.

*   **Parameters:** **report** ([_ExecutionMassStatus_](#nautilus_trader.execution.reports.ExecutionMassStatus)) – The execution mass status report to reconcile.

#### reconcile\_execution\_report(self, report: [ExecutionReport](#nautilus_trader.execution.reports.ExecutionReport)) → bool

Check the given execution report.

*   **Parameters:** **report** ([_ExecutionReport_](#nautilus_trader.execution.reports.ExecutionReport)) – The execution report to check.
*   **Returns:** True if reconciliation successful, else False.
*   **Return type:** bool

### _async_ reconcile\_execution\_state(self, double timeout\_secs: float = 10.0) → bool

Reconcile the internal execution state with all execution clients (external state).

*   **Parameters:** **timeout\_secs** (_double_ _,_ _default 10.0_) – The timeout (seconds) for reconciliation to complete.
*   **Returns:** True if states reconcile within timeout, else False.
*   **Return type:** bool
*   **Raises:** **ValueError** – If timeout\_secs is not positive (> 0).

#### reconciliation

bool

Return whether the reconciliation process will be run on start.

*   **Return type:** bool
*   **Type:** ExecutionEngine.reconciliation

#### register\_client(self, ExecutionClient client) → void

Register the given execution client with the execution engine.

If the client.venue is `None` and a default routing client has not been previously registered then will be registered as such.

*   **Parameters:** **client** ([_ExecutionClient_](#nautilus_trader.execution.client.ExecutionClient)) – The execution client to register.
*   **Raises:** **ValueError** – If client is already registered with the execution engine.

#### register\_default\_client(self, ExecutionClient client) → void

Register the given client as the default routing client (when a specific venue routing cannot be found).

Any existing default routing client will be overwritten.

*   **Parameters:** **client** ([_ExecutionClient_](#nautilus_trader.execution.client.ExecutionClient)) – The client to register.

#### register\_external\_order\_claims(self, Strategy strategy) → void

Register the given strategies external order claim instrument IDs (if any)

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy for the registration.
*   **Raises:** [**InvalidConfiguration**](/docs/latest/api_reference/config#nautilus_trader.common.config.InvalidConfiguration) – If a strategy is already registered to claim external orders for an instrument ID.

#### register\_oms\_type(self, Strategy strategy) → void

Register the given trading strategies OMS (Order Management System) type.

*   **Parameters:** **strategy** ([_Strategy_](/docs/latest/api_reference/trading#nautilus_trader.trading.Strategy)) – The strategy for the registration.

#### register\_venue\_routing(self, ExecutionClient client, Venue venue) → void

Register the given client to route orders to the given venue.

Any existing client in the routing map for the given venue will be overwritten.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue to route orders to.
    *   **client** ([_ExecutionClient_](#nautilus_trader.execution.client.ExecutionClient)) – The client for the venue routing.

#### registered\_clients

list\[ClientId\]

Return the execution clients registered with the engine.

*   **Return type:** list\[[ClientId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)\]
*   **Type:** ExecutionEngine.registered\_clients

#### report\_count

‘int’

The total count of reports received by the engine.

*   **Returns:** int
*   **Type:** report\_count

#### reset(self) → void

Reset the component.

All stateful fields are reset to their initial value.

While executing on\_reset() any exception will be logged and reraised, then the component will remain in a `RESETTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### resume(self) → void

Resume the component.

While executing on\_resume() any exception will be logged and reraised, then the component will remain in a `RESUMING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### set\_convert\_quote\_qty\_to\_base(self, bool value) → void

Set the convert\_quote\_qty\_to\_base flag with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### set\_manage\_own\_order\_books(self, bool value) → void

Set the manage\_own\_order\_books setting with the given value.

*   **Parameters:** **value** (_bool_) – The value to set.

#### shutdown\_system(self, str reason=None) → void

Initiate a system-wide shutdown by generating and publishing a ShutdownSystem command.

The command is handled by the system’s NautilusKernel, which will invoke either stop (synchronously) or stop\_async (asynchronously) depending on the execution context and the presence of an active event loop.

*   **Parameters:** **reason** (_str_ _,_ _optional_) – The reason for issuing the shutdown command.

#### snapshot\_orders

If order state snapshots should be persisted.

*   **Returns:** bool

#### snapshot\_positions

If position state snapshots should be persisted.

*   **Returns:** bool

#### snapshot\_positions\_interval\_secs

The interval (seconds) at which additional position state snapshots are persisted.

*   **Returns:** double

#### snapshot\_positions\_timer\_name

#### start(self) → void

Start the component.

While executing on\_start() any exception will be logged and reraised, then the component will remain in a `STARTING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### state

ComponentState

Return the components current state.

*   **Return type:** ComponentState
*   **Type:** Component.state

#### stop(self) → void

Stop the component.

While executing on\_stop() any exception will be logged and reraised, then the component will remain in a `STOPPING` state.

#### WARNING

Do not override.

If the component is not in a valid state from which to execute this method, then the component state will not change, and an error will be logged.

#### stop\_clients(self) → void

Stop the registered clients.

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

## Class: OrderManager

Bases: `object`

OrderManager(Clock clock, MessageBus msgbus, Cache cache, str component\_name, bool active\_local, submit\_order\_handler: Callable\[\[SubmitOrder\], None\] = None, cancel\_order\_handler: Callable\[\[Order\], None\] = None, modify\_order\_handler: Callable\[\[Order, Quantity\], None\] = None, bool debug=False, bool log\_events=True, bool log\_commands=True)

Provides a generic order execution manager.

*   **Parameters:**
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the order manager.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the order manager.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the order manager.
    *   **component\_name** (_str_) – The component name for the order manager.
    *   **active\_local** (_str_) – If the manager is for active local orders.
    *   **submit\_order\_handler** (_Callable_ _\[_ _\[_[_SubmitOrder_](#nautilus_trader.execution.messages.SubmitOrder) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The handler to call when submitting orders.
    *   **cancel\_order\_handler** (_Callable_ _\[_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The handler to call when canceling orders.
    *   **modify\_order\_handler** (_Callable_ _\[_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _,_ [_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The handler to call when modifying orders (limited to modifying quantity).
    *   **debug** (_bool_ _,_ _default False_) – If debug mode is active (will provide extra debug logging).
*   **Raises:**
    *   **TypeError** – If submit\_order\_handler is not `None` and not of type Callable.
    *   **TypeError** – If cancel\_order\_handler is not `None` and not of type Callable.
    *   **TypeError** – If modify\_order\_handler is not `None` and not of type Callable.

#### active\_local

#### cache\_submit\_order\_command(self, SubmitOrder command) → void

Cache the given submit order command with the manager.

*   **Parameters:** **command** ([_SubmitOrder_](#nautilus_trader.execution.messages.SubmitOrder)) – The submit order command to cache.

#### cancel\_order(self, Order order) → void

Cancel the given order with the manager.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to cancel.

#### create\_new\_submit\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None) → void

Create a new submit order command for the given order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order for the command.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID for the command.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The client ID for the command.

#### debug

#### get\_submit\_order\_commands(self) → dict

Return the managers cached submit order commands.

*   **Return type:** dict\[[ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId), [SubmitOrder](#nautilus_trader.execution.messages.SubmitOrder)\]

#### handle\_contingencies(self, Order order) → void

#### handle\_contingencies\_update(self, Order order) → void

#### handle\_event(self, Event event) → void

Handle the given event.

If a handler for the given event is not implemented then this will simply be a no-op.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event to handle

#### handle\_order\_canceled(self, OrderCanceled canceled) → void

#### handle\_order\_expired(self, OrderExpired expired) → void

#### handle\_order\_filled(self, OrderFilled filled) → void

#### handle\_order\_rejected(self, OrderRejected rejected) → void

#### handle\_order\_updated(self, OrderUpdated updated) → void

#### handle\_position\_event(self, PositionEvent event) → void

#### log\_commands

#### log\_events

#### modify\_order\_quantity(self, Order order, Quantity new\_quantity) → void

Modify the given order with the manager.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to modify.

#### pop\_submit\_order\_command(self, ClientOrderId client\_order\_id) → [SubmitOrder](#nautilus_trader.execution.messages.SubmitOrder)

Pop the submit order command for the given client\_order\_id out of the managers cache (if found).

*   **Parameters:** **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the command to pop.
*   **Return type:** SubmitOrder or `None`

#### reset(self) → void

Reset the manager, clearing all stateful values.

#### send\_algo\_command(self, TradingCommand command, ExecAlgorithmId exec\_algorithm\_id) → void

#### send\_emulator\_command(self, TradingCommand command) → void

#### send\_exec\_command(self, Command command) → void

#### send\_exec\_event(self, OrderEvent event) → void

#### send\_risk\_command(self, TradingCommand command) → void

#### send\_risk\_event(self, OrderEvent event) → void

#### should\_manage\_order(self, Order order) → bool

Check if the given order should be managed.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to check.
*   **Returns:** True if the order should be managed, else False.
*   **Return type:** bool

## Class: MatchingCore

Bases: `object`

MatchingCore(InstrumentId instrument\_id, Price price\_increment, trigger\_stop\_order: Callable, fill\_market\_order: Callable, fill\_limit\_order: Callable)

Provides a generic order matching core.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the matching core.
    *   **price\_increment** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The minimum price increment (tick size) for the matching core.
    *   **trigger\_stop\_order** (_Callable_ _\[_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_ _,_ _None_ _\]_) – The callable when a stop order is triggered.
    *   **fill\_market\_order** (_Callable_ _\[_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_ _,_ _None_ _\]_) – The callable when a market order is filled.
    *   **fill\_limit\_order** (_Callable_ _\[_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_ _,_ _None_ _\]_) – The callable when a limit order is filled.

#### add\_order(self, Order order) → void

#### ask

Price | None

Return the current ask price for the matching core.

*   **Return type:** Price or `None`
*   **Type:** MatchingCore.ask

#### ask\_raw

#### bid

Price | None

Return the current bid price for the matching core.

*   **Return type:** Price or `None`
*   **Type:** MatchingCore.bid

#### bid\_raw

#### delete\_order(self, Order order) → void

#### get\_order(self, ClientOrderId client\_order\_id) → [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)

#### get\_orders(self) → list

#### get\_orders\_ask(self) → list

#### get\_orders\_bid(self) → list

#### instrument\_id

InstrumentId

Return the instrument ID for the matching core.

*   **Return type:** [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)
*   **Type:** MatchingCore.instrument\_id

#### is\_ask\_initialized

#### is\_bid\_initialized

#### is\_last\_initialized

#### is\_limit\_matched(self, OrderSide side, Price price) → bool

#### is\_stop\_triggered(self, OrderSide side, Price trigger\_price) → bool

#### is\_touch\_triggered(self, OrderSide side, Price trigger\_price) → bool

#### iterate(self, uint64\_t timestamp\_ns) → void

#### last

Price | None

Return the current last price for the matching core.

*   **Return type:** Price or `None`
*   **Type:** MatchingCore.last

#### last\_raw

#### match\_limit\_if\_touched\_order(self, Order order, bool initial) → void

#### match\_limit\_order(self, Order order) → void

#### match\_market\_if\_touched\_order(self, Order order) → void

#### match\_order(self, Order order, bool initial=False) → void

Match the given order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to match.
    *   **initial** (_bool_ _,_ _default False_) – If this is an initial match.
*   **Raises:** **TypeError** – If the order.order\_type is an invalid type for the core (e.g. MARKET).

#### match\_stop\_limit\_order(self, Order order, bool initial) → void

#### match\_stop\_market\_order(self, Order order) → void

#### match\_trailing\_stop\_limit\_order(self, Order order, bool initial) → void

#### match\_trailing\_stop\_market\_order(self, Order order) → void

#### order\_exists(self, ClientOrderId client\_order\_id) → bool

#### price\_increment

Price

Return the instruments minimum price increment (tick size) for the matching core.

*   **Return type:** [Price](/docs/latest/api_reference/model/#nautilus_trader.model.Price)
*   **Type:** MatchingCore.price\_increment

#### price\_precision

int

Return the instruments price precision for the matching core.

*   **Return type:** int
*   **Type:** MatchingCore.price\_precision

#### reset(self) → void

## Messages

## Class: BatchCancelOrders

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

BatchCancelOrders(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, list cancels, UUID4 command\_id, uint64\_t ts\_init, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to batch cancel orders working on a venue for an instrument.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **cancels** (_list_ _\[_[_CancelOrder_](#nautilus_trader.execution.messages.CancelOrder) _\]_) – The inner list of cancel order commands.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.
*   **Raises:**
    *   **ValueError** – If cancels is empty.
    *   **ValueError** – If cancels contains a type other than CancelOrder.

#### cancels

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

### _static_ from\_dict(dict values) → [BatchCancelOrders](#nautilus_trader.execution.messages.BatchCancelOrders)

Return a batch cancel order command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [BatchCancelOrders](#nautilus_trader.execution.messages.BatchCancelOrders)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(BatchCancelOrders obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: CancelAllOrders

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

CancelAllOrders(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, OrderSide order\_side, UUID4 command\_id, uint64\_t ts\_init, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to cancel all orders for an instrument.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **order\_side** (_OrderSide_) – The order side for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

### _static_ from\_dict(dict values) → [CancelAllOrders](#nautilus_trader.execution.messages.CancelAllOrders)

Return a cancel order command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [CancelAllOrders](#nautilus_trader.execution.messages.CancelAllOrders)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### order\_side

The order side for the command.

*   **Returns:** OrderSide

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(CancelAllOrders obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: CancelOrder

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

CancelOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, UUID4 command\_id, uint64\_t ts\_init, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to cancel an order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to cancel.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue) to cancel.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### client\_order\_id

The client order ID associated with the command.

*   **Returns:** ClientOrderId

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

### _static_ from\_dict(dict values) → [CancelOrder](#nautilus_trader.execution.messages.CancelOrder)

Return a cancel order command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [CancelOrder](#nautilus_trader.execution.messages.CancelOrder)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(CancelOrder obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue\_order\_id

The venue order ID associated with the command.

*   **Returns:** VenueOrderId or `None`

## Class: ExecutionReportCommand

Bases: [`Command`](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)

ExecutionReportCommand(InstrumentId instrument\_id: InstrumentId | None, datetime start: datetime | None, datetime end: datetime | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

The base class for all execution report commands.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **start** (_datetime_ _,_ _optional_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_ _,_ _optional_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### end

The end datetime (UTC) of request time range.

:returns datetime or `None`

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

:returns datetime or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: GenerateExecutionMassStatus

Bases: [`ExecutionReportCommand`](#nautilus_trader.execution.messages.ExecutionReportCommand)

GenerateExecutionMassStatus(TraderId trader\_id, ClientId client\_id, UUID4 command\_id, uint64\_t ts\_init, Venue venue: Venue | None = None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Command to generate an execution mass status report.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The client ID for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue) _,_ _optional_) – The venue for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The client ID associated with the command.

*   **Returns:** ClientId

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### end

The end datetime (UTC) of request time range.

:returns datetime or `None`

### _static_ from\_dict(dict values) → [GenerateExecutionMassStatus](#nautilus_trader.execution.messages.GenerateExecutionMassStatus)

Return a generate execution mass status command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [GenerateExecutionMassStatus](#nautilus_trader.execution.messages.GenerateExecutionMassStatus)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

:returns datetime or `None`

### _static_ to\_dict(GenerateExecutionMassStatus obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue

The venue associated with the command.

*   **Returns:** Venue or `None`

## Class: GenerateFillReports

Bases: [`ExecutionReportCommand`](#nautilus_trader.execution.messages.ExecutionReportCommand)

GenerateFillReports(InstrumentId instrument\_id: InstrumentId | None, VenueOrderId venue\_order\_id: VenueOrderId | None, datetime start: datetime | None, datetime end: datetime | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Command to generate fill reports.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue) to query.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### end

The end datetime (UTC) of request time range.

:returns datetime or `None`

### _static_ from\_dict(dict values) → [GenerateFillReports](#nautilus_trader.execution.messages.GenerateFillReports)

Return a generate fill reports command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [GenerateFillReports](#nautilus_trader.execution.messages.GenerateFillReports)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

:returns datetime or `None`

### _static_ to\_dict(GenerateFillReports obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue\_order\_id

The venue order ID associated with the command.

*   **Returns:** VenueOrderId or `None`

## Class: GenerateOrderStatusReport

Bases: [`ExecutionReportCommand`](#nautilus_trader.execution.messages.ExecutionReportCommand)

GenerateOrderStatusReport(InstrumentId instrument\_id: InstrumentId | None, ClientOrderId client\_order\_id: ClientOrderId | None, VenueOrderId venue\_order\_id: VenueOrderId | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Command to generate an order status report.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to update.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue) to query.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_order\_id

The client order ID associated with the command.

*   **Returns:** ClientOrderId

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### end

The end datetime (UTC) of request time range.

:returns datetime or `None`

### _static_ from\_dict(dict values) → [GenerateOrderStatusReport](#nautilus_trader.execution.messages.GenerateOrderStatusReport)

Return a generate order status report command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [GenerateOrderStatusReport](#nautilus_trader.execution.messages.GenerateOrderStatusReport)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

:returns datetime or `None`

### _static_ to\_dict(GenerateOrderStatusReport obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue\_order\_id

The venue order ID associated with the command.

*   **Returns:** VenueOrderId or `None`

## Class: GenerateOrderStatusReports

Bases: [`ExecutionReportCommand`](#nautilus_trader.execution.messages.ExecutionReportCommand)

GenerateOrderStatusReports(InstrumentId instrument\_id: InstrumentId | None, datetime start: datetime | None, datetime end: datetime | None, bool open\_only, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, LogLevel log\_receipt\_level=LogLevel.INFO, UUID4 correlation\_id=None) -> None

Command to generate order status reports.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **open\_only** (_bool_) – If True then only open orders will be requested.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.
    *   **log\_receipt\_level** (_LogLevel_ _,_ _default 'INFO'_) – The log level for logging received reports. Must be either LogLevel.DEBUG or LogLevel.INFO.

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### end

The end datetime (UTC) of request time range.

:returns datetime or `None`

### _static_ from\_dict(dict values) → [GenerateOrderStatusReports](#nautilus_trader.execution.messages.GenerateOrderStatusReports)

Return a generate order status reports command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [GenerateOrderStatusReports](#nautilus_trader.execution.messages.GenerateOrderStatusReports)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### log\_receipt\_level

The log level for logging received reports.

*   **Returns:** LogLevel

#### open\_only

If the request is only for open orders.

*   **Returns:** bool

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

:returns datetime or `None`

### _static_ to\_dict(GenerateOrderStatusReports obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: GeneratePositionStatusReports

Bases: [`ExecutionReportCommand`](#nautilus_trader.execution.messages.ExecutionReportCommand)

GeneratePositionStatusReports(InstrumentId instrument\_id: InstrumentId | None, datetime start: datetime | None, datetime end: datetime | None, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, LogLevel log\_receipt\_level=LogLevel.INFO, UUID4 correlation\_id=None) -> None

Command to generate position status reports.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **start** (_datetime_) – The start datetime (UTC) of request time range (inclusive).
    *   **end** (_datetime_) – The end datetime (UTC) of request time range. The inclusiveness depends on individual data client implementation.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.
    *   **log\_receipt\_level** (_LogLevel_ _,_ _default 'INFO'_) – The log level for logging received reports. Must be either LogLevel.DEBUG or LogLevel.INFO.

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### end

The end datetime (UTC) of request time range.

:returns datetime or `None`

### _static_ from\_dict(dict values) → [GeneratePositionStatusReports](#nautilus_trader.execution.messages.GeneratePositionStatusReports)

Return a generate position status reports command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [GeneratePositionStatusReports](#nautilus_trader.execution.messages.GeneratePositionStatusReports)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### log\_receipt\_level

The log level for logging received reports.

*   **Returns:** LogLevel

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### start

The start datetime (UTC) of request time range (inclusive).

:returns datetime or `None`

### _static_ to\_dict(GeneratePositionStatusReports obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: ModifyOrder

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

ModifyOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, Quantity quantity: Quantity | None, Price price: Price | None, Price trigger\_price: Price | None, UUID4 command\_id, uint64\_t ts\_init, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to modify the properties of an existing order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID to update.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue) to update.
    *   **quantity** (Quantity or `None`) – The quantity for the order update.
    *   **price** (Price or `None`) – The price for the order update.
    *   **trigger\_price** (Price or `None`) – The trigger price for the order update.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### client\_order\_id

The client order ID associated with the command.

*   **Returns:** ClientOrderId

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

### _static_ from\_dict(dict values) → [ModifyOrder](#nautilus_trader.execution.messages.ModifyOrder)

Return a modify order command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [ModifyOrder](#nautilus_trader.execution.messages.ModifyOrder)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### price

The updated price for the command.

*   **Returns:** Price or `None`

#### quantity

The updated quantity for the command.

*   **Returns:** Quantity or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(ModifyOrder obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### trigger\_price

The updated trigger price for the command.

*   **Returns:** Price or `None`

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue\_order\_id

The venue order ID associated with the command.

*   **Returns:** VenueOrderId or `None`

## Class: QueryAccount

Bases: [`Command`](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)

QueryAccount(TraderId trader\_id, AccountId account\_id, UUID4 command\_id, uint64\_t ts\_init, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to query an account.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID to query.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### account\_id

The account ID to query.

*   **Returns:** AccountId

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

### _static_ from\_dict(dict values) → [QueryAccount](#nautilus_trader.execution.messages.QueryAccount)

Return a query account command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [QueryAccount](#nautilus_trader.execution.messages.QueryAccount)

#### id

The command message ID.

*   **Returns:** UUID4

#### params

Additional parameters for the command.

*   **Returns:** dict\[str, object\]

### _static_ to\_dict(QueryAccount obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: QueryOrder

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

QueryOrder(TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, ClientOrderId client\_order\_id, VenueOrderId venue\_order\_id: VenueOrderId | None, UUID4 command\_id, uint64\_t ts\_init, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to query an order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)) – The client order ID for the order to query.
    *   **venue\_order\_id** (VenueOrderId or `None`) – The venue order ID (assigned by the venue) to query.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### client\_order\_id

The client order ID for the order to query.

*   **Returns:** ClientOrderId

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

### _static_ from\_dict(dict values) → [QueryOrder](#nautilus_trader.execution.messages.QueryOrder)

Return a query order command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [QueryOrder](#nautilus_trader.execution.messages.QueryOrder)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(QueryOrder obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

#### venue\_order\_id

The venue order ID for the order to query.

*   **Returns:** VenueOrderId or `None`

## Class: SubmitOrder

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

SubmitOrder(TraderId trader\_id, StrategyId strategy\_id, Order order, UUID4 command\_id, uint64\_t ts\_init, PositionId position\_id: PositionId | None = None, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to submit the given order.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to submit.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID for the command.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### exec\_algorithm\_id

The execution algorithm ID for the order.

*   **Returns:** ExecAlgorithmId or `None`

### _static_ from\_dict(dict values) → [SubmitOrder](#nautilus_trader.execution.messages.SubmitOrder)

Return a submit order command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [SubmitOrder](#nautilus_trader.execution.messages.SubmitOrder)

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### order

The order to submit.

*   **Returns:** Order

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### position\_id

The position ID to associate with the order.

*   **Returns:** PositionId or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(SubmitOrder obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: SubmitOrderList

Bases: [`TradingCommand`](#nautilus_trader.execution.messages.TradingCommand)

SubmitOrderList(TraderId trader\_id, StrategyId strategy\_id, OrderList order\_list, UUID4 command\_id, uint64\_t ts\_init, PositionId position\_id: PositionId | None = None, ClientId client\_id=None, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

Represents a command to submit an order list consisting of an order batch/bulk of related parent-child contingent orders.

This command can correspond to a NewOrderList message for the FIX protocol.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **order\_list** ([_OrderList_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)) – The order list to submit.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The command ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID for the command.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The execution client ID for the command.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### exec\_algorithm\_id

The execution algorithm ID for the order list.

*   **Returns:** ExecAlgorithmId or `None`

### _static_ from\_dict(dict values) → [SubmitOrderList](#nautilus_trader.execution.messages.SubmitOrderList)

Return a submit order list command from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _object_ _\]_) – The values for initialization.
*   **Return type:** [SubmitOrderList](#nautilus_trader.execution.messages.SubmitOrderList)

#### has\_emulated\_order

If the contained order\_list holds at least one emulated order.

*   **Returns:** bool

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### order\_list

The order list to submit.

*   **Returns:** OrderList

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### position\_id

The position ID to associate with the orders.

*   **Returns:** PositionId or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

### _static_ to\_dict(SubmitOrderList obj)

Return a dictionary representation of this object.

*   **Return type:** dict\[str, object\]

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: TradingCommand

Bases: [`Command`](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)

TradingCommand(ClientId client\_id: ClientId | None, TraderId trader\_id, StrategyId strategy\_id, InstrumentId instrument\_id, UUID4 command\_id, uint64\_t ts\_init, dict params: dict | None = None, UUID4 correlation\_id=None) -> None

The base class for all trading related commands.

*   **Parameters:**
    *   **client\_id** (ClientId or `None`) – The execution client ID for the command.
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the command.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the command.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the command.
    *   **command\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The commands ID.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **params** (_dict_ \*\[\*_str_ _,_ _object_ _\]_ _,_ _optional_) – Additional parameters for the command.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### client\_id

The execution client ID for the command.

*   **Returns:** ClientId or `None`

#### correlation\_id

The command correlation ID.

*   **Returns:** UUID4 or `None`

#### id

The command message ID.

*   **Returns:** UUID4

#### instrument\_id

The instrument ID associated with the command.

*   **Returns:** InstrumentId

#### params

Additional specific parameters for the command.

*   **Returns:** dict\[str, object\] or `None`

#### strategy\_id

The strategy ID associated with the command.

*   **Returns:** StrategyId

#### trader\_id

The trader ID associated with the command.

*   **Returns:** TraderId

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Reports

## Class: ExecutionReport

Bases: [`Document`](/docs/latest/api_reference/core#nautilus_trader.core.message.Document)

The base class for all execution reports.

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: OrderStatusReport

Bases: [`ExecutionReport`](#nautilus_trader.execution.reports.ExecutionReport)

Represents an order status at a point in time.

Reporting is best-effort; if filled exceeds quantity due to venue anomalies, avoid negative leaves\_qty by clamping to zero.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID for the report.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the report.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The reported order ID (assigned by the venue).
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The reported order side.
    *   **order\_type** (_OrderType_) – The reported order type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}) – The reported order time in force.
    *   **order\_status** (_OrderStatus_) – The reported order status at the exchange.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The reported order original quantity.
    *   **filled\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The reported filled quantity at the exchange.
    *   **report\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The report ID.
    *   **ts\_accepted** (_int_) – UNIX timestamp (nanoseconds) when the reported order was accepted.
    *   **ts\_last** (_int_) – UNIX timestamp (nanoseconds) of the last order status change.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The reported client order ID.
    *   **order\_list\_id** ([_OrderListId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId) _,_ _optional_) – The reported order list ID associated with the order.
    *   **venue\_position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The reported venue position ID for the order. If the trading venue has associated a position ID / ticket with the order then pass that here, otherwise pass `None` and the execution engine OMS will handle position ID resolution.
    *   **contingency\_type** (ContingencyType, default `NO_CONTINGENCY`) – The reported order contingency type.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reported order price (LIMIT).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The reported order trigger price (STOP).
    *   **trigger\_type** (TriggerType, default `NO_TRIGGER`) – The reported order trigger type.
    *   **limit\_offset** (_Decimal_ _,_ _optional_) – The trailing offset for the order price (LIMIT).
    *   **trailing\_offset** (_Decimal_ _,_ _optional_) – The trailing offset for the trigger price (STOP).
    *   **trailing\_offset\_type** (TrailingOffsetType, default `NO_TRAILING_OFFSET`) – The order trailing offset type.
    *   **avg\_px** (_Decimal_ _,_ _optional_) – The reported order average fill price.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The reported order quantity displayed on the public book (iceberg).
    *   **post\_only** (_bool_ _,_ _default False_) – If the reported order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the reported order carries the ‘reduce-only’ execution instruction.
    *   **cancel\_reason** (_str_ _,_ _optional_) – The reported reason for order cancellation.
    *   **ts\_triggered** (_int_ _,_ _optional_) – UNIX timestamp (nanoseconds) when the object was initialized.
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If filled\_qty is negative (< 0).
    *   **ValueError** – If trigger\_price is not `None` and trigger\_price is equal to `NO_TRIGGER`.
    *   **ValueError** – If limit\_offset or trailing\_offset is not `None` and trailing\_offset\_type is equal to `NO_TRAILING_OFFSET`.

### _property_ is\_open _: bool_

Return whether the reported order status is ‘open’.

*   **Return type:** bool

#### is\_order\_updated(order: [Order](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.base.Order)) → bool

Return whether the order has been updated based on this report.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to compare against.
*   **Return type:** bool

#### to\_dict() → dict\[str, Any\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, Any\]

### _classmethod_ from\_dict(values: dict\[str, Any\]) → [OrderStatusReport](#nautilus_trader.execution.reports.OrderStatusReport)

Return an order status report from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The values for initialization.
*   **Return type:** [OrderStatusReport](#nautilus_trader.execution.reports.OrderStatusReport)

#### to\_pyo3() → OrderStatusReport

### _static_ from\_pyo3(pyo3\_report: OrderStatusReport) → [OrderStatusReport](#nautilus_trader.execution.reports.OrderStatusReport)

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: FillReport

Bases: [`ExecutionReport`](#nautilus_trader.execution.reports.ExecutionReport)

Represents a report of a single order fill.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID for the report.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The reported instrument ID for the trade.
    *   **venue\_order\_id** ([_VenueOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId)) – The reported venue order ID (assigned by the venue) for the trade.
    *   **trade\_id** ([_TradeId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TradeId)) – The reported trade match ID (assigned by the venue).
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The reported order side for the trade.
    *   **last\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The reported quantity of the trade.
    *   **last\_px** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The reported price of the trade.
    *   **commission** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The reported commission for the trade. If no commission then use a zero Money amount of the commission currency.
    *   **liquidity\_side** (LiquiditySide {`NO_LIQUIDITY_SIDE`, `MAKER`, `TAKER`}) – The reported liquidity side for the trade.
    *   **report\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The report ID.
    *   **ts\_event** (_int_) – UNIX timestamp (nanoseconds) when the trade occurred.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The reported client order ID for the trade.
    *   **venue\_position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The reported venue position ID for the trade. If the trading venue has assigned a position ID / ticket for the trade then pass that here, otherwise pass `None` and the execution engine OMS will handle position ID resolution.
*   **Raises:** **ValueError** – If last\_qty is not positive (> 0).

#### to\_dict() → dict\[str, Any\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, Any\]

### _classmethod_ from\_dict(values: dict\[str, Any\]) → [FillReport](#nautilus_trader.execution.reports.FillReport)

Return a fill report from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The values for initialization.
*   **Return type:** [FillReport](#nautilus_trader.execution.reports.FillReport)

#### to\_pyo3() → FillReport

### _static_ from\_pyo3(pyo3\_report: FillReport) → [FillReport](#nautilus_trader.execution.reports.FillReport)

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: PositionStatusReport

Bases: [`ExecutionReport`](#nautilus_trader.execution.reports.ExecutionReport)

Represents a position status at a point in time.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID for the report.
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The reported instrument ID for the position.
    *   **position\_side** (PositionSide {`FLAT`, `LONG`, `SHORT`}) – The reported position side at the exchange.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The reported position quantity at the exchange.
    *   **report\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The report ID.
    *   **ts\_last** (_int_) – UNIX timestamp (nanoseconds) of the last position change.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the object was initialized.
    *   **venue\_position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The reported venue position ID (assigned by the venue). If the trading venue has assigned a position ID / ticket for the trade then pass that here, otherwise pass `None` and the execution engine OMS will handle position ID resolution.
    *   **avg\_px\_open** (_Decimal_ _,_ _optional_) – The reported position average open price.

### _static_ create\_flat(account\_id: [AccountId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId), instrument\_id: [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), size\_precision: int, ts\_init: int, report\_id: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.uuid.UUID4) | None = None) → [PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)

#### to\_dict() → dict\[str, Any\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, Any\]

### _classmethod_ from\_dict(values: dict\[str, Any\]) → [PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)

Return a position status report from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The values for initialization.
*   **Return type:** [PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)

#### to\_pyo3() → PositionStatusReport

### _static_ from\_pyo3(pyo3\_report: PositionStatusReport) → [PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

## Class: ExecutionMassStatus

Bases: [`Document`](/docs/latest/api_reference/core#nautilus_trader.core.message.Document)

Represents an execution mass status report for an execution client - including status of all orders, trades for those orders and open positions.

*   **Parameters:**
    *   **venue** ([_Venue_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) – The venue for the report.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId)) – The client ID for the report.
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account ID for the report.
    *   **report\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The report ID.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the object was initialized.

### _property_ order\_reports _: dict\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId), [OrderStatusReport](#nautilus_trader.execution.reports.OrderStatusReport)\]_

The order status reports.

*   **Return type:** dict\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId), [OrderStatusReport](#nautilus_trader.execution.reports.OrderStatusReport)\]

### _property_ fill\_reports _: dict\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId), list\[[FillReport](#nautilus_trader.execution.reports.FillReport)\]\]_

The fill reports.

*   **Return type:** dict\[[VenueOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.VenueOrderId), list\[[FillReport](#nautilus_trader.execution.reports.FillReport)\]

### _property_ position\_reports _: dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), list\[[PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)\]\]_

The position status reports.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), list\[[PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)\]\]

#### add\_order\_reports(reports: list\[[OrderStatusReport](#nautilus_trader.execution.reports.OrderStatusReport)\]) → None

Add the order reports to the mass status.

*   **Parameters:** **reports** (_list_ _\[_[_OrderStatusReport_](#nautilus_trader.execution.reports.OrderStatusReport) _\]_) – The list of reports to add.
*   **Raises:** **TypeError** – If reports contains a type other than OrderStatusReport.

#### add\_fill\_reports(reports: list\[[FillReport](#nautilus_trader.execution.reports.FillReport)\]) → None

Add the fill reports to the mass status.

*   **Parameters:** **reports** (_list_ _\[_[_FillReport_](#nautilus_trader.execution.reports.FillReport) _\]_) – The list of reports to add.
*   **Raises:** **TypeError** – If reports contains a type other than FillReport.

#### add\_position\_reports(reports: list\[[PositionStatusReport](#nautilus_trader.execution.reports.PositionStatusReport)\]) → None

Add the position status reports to the mass status.

*   **Parameters:** **reports** (_list_ _\[_[_PositionStatusReport_](#nautilus_trader.execution.reports.PositionStatusReport) _\]_) – The reports to add.

#### to\_dict() → dict\[str, Any\]

Return a dictionary representation of this object.

*   **Return type:** dict\[str, Any\]

#### to\_pyo3() → ExecutionMassStatus

### _classmethod_ from\_dict(values: dict\[str, Any\]) → [ExecutionMassStatus](#nautilus_trader.execution.reports.ExecutionMassStatus)

Return an execution mass status from the given dict values.

*   **Parameters:** **values** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_) – The values for initialization.
*   **Return type:** [ExecutionMassStatus](#nautilus_trader.execution.reports.ExecutionMassStatus)

#### id

The document message ID.

*   **Returns:** UUID4

#### ts\_init

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Returns:** uint64\_t

---

