

# Common

The common subpackage provides generic/common parts for assembling the frameworks various components.

More domain specific concepts are introduced above the core base layer. The ID cache is implemented, a base Clock with Test and Live implementations which can control many Timer instances.

Trading domain specific components for generating Order and Identifier objects, common logging components, a high performance Queue and UUID4 factory.

## Class: Environment

Bases: `Enum`

Represents the environment context for a Nautilus system.

#### BACKTEST _\= 'backtest'_

#### SANDBOX _\= 'sandbox'_

#### LIVE _\= 'live'_

The Actor class allows traders to implement their own customized components.

A user can inherit from Actor and optionally override any of the “on” named event handler methods. The class is not entirely initialized in a stand-alone way, the intended usage is to pass actors to a Trader so that they can be fully “wired” into the platform. Exceptions will be raised if an Actor attempts to operate without a managing Trader instance.

## Class: Actor

Bases: [`Component`](#nautilus_trader.common.component.Component)

Actor(config: ActorConfig | None = None) -> None

The base class for all actor components.

*   **Parameters:** **config** ([_ActorConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ActorConfig) _,_ _optional_) – The actor configuration.
*   **Raises:** **TypeError** – If config is not of type ActorConfig.

#### WARNING

*   This class should not be used directly, but through a concrete subclass.
*   Do not call components such as clock and logger in the \_\_init\_\_ prior to registration.

#### active\_task\_ids(self) → list

Return the active task identifiers.

*   **Return type:** list\[[TaskId](#nautilus_trader.common.executor.TaskId)\]

#### add\_synthetic(self, SyntheticInstrument synthetic) → void

Add the created synthetic instrument to the cache.

*   **Parameters:** **synthetic** ([_SyntheticInstrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.SyntheticInstrument)) – The synthetic instrument to add to the cache.
*   **Raises:** **KeyError** – If synthetic is already in the cache.

#### cache

The read-only cache for the actor.

*   **Returns:** CacheFacade

#### cancel\_all\_tasks(self) → void

Cancel all queued and active tasks.

#### cancel\_task(self, task\_id: [TaskId](#nautilus_trader.common.executor.TaskId)) → void

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](#nautilus_trader.common.executor.TaskId)) – The task identifier.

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

*   **Return type:** list\[[TaskId](#nautilus_trader.common.executor.TaskId)\]

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the actor.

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
*   **Return type:** [TaskId](#nautilus_trader.common.executor.TaskId)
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

## Class: OrderFactory

Bases: `object`

OrderFactory(TraderId trader\_id, StrategyId strategy\_id, Clock clock, CacheFacade cache: CacheFacade | None = None, bool use\_uuid\_client\_order\_ids=False, bool use\_hyphens\_in\_client\_order\_ids=True) -> None

A factory class which provides different order types.

The TraderId tag and StrategyId tag will be inserted into all IDs generated.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID (only numerical tag sent to venue).
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID (only numerical tag sent to venue).
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the factory.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade) _,_ _optional_) – The cache facade for the order factory.
    *   **use\_uuid\_client\_order\_ids** (_bool_ _,_ _default False_) – If UUID4’s should be used for client order ID values.
    *   **use\_hyphens\_in\_client\_order\_ids** (_bool_ _,_ _default True_) – If hyphens should be used in generated client order ID values.

#### bracket(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ContingencyType contingency\_type=ContingencyType.OUO, OrderType entry\_order\_type=OrderType.MARKET, Price entry\_price=None, Price entry\_trigger\_price=None, datetime expire\_time=None, TimeInForce time\_in\_force=TimeInForce.GTC, bool entry\_post\_only=False, ExecAlgorithmId entry\_exec\_algorithm\_id=None, dict entry\_exec\_algorithm\_params=None, list entry\_tags=None, ClientOrderId entry\_client\_order\_id=None, OrderType tp\_order\_type=OrderType.LIMIT, Price tp\_price=None, Price tp\_trigger\_price=None, TriggerType tp\_trigger\_type=TriggerType.DEFAULT, Price tp\_activation\_price=None, tp\_trailing\_offset: Decimal = None, TrailingOffsetType tp\_trailing\_offset\_type=TrailingOffsetType.PRICE, tp\_limit\_offset: Decimal = None, TimeInForce tp\_time\_in\_force=TimeInForce.GTC, bool tp\_post\_only=True, ExecAlgorithmId tp\_exec\_algorithm\_id=None, dict tp\_exec\_algorithm\_params=None, list tp\_tags=None, ClientOrderId tp\_client\_order\_id=None, OrderType sl\_order\_type=OrderType.STOP\_MARKET, Price sl\_trigger\_price=None, TriggerType sl\_trigger\_type=TriggerType.DEFAULT, Price sl\_activation\_price=None, sl\_trailing\_offset: Decimal = None, TrailingOffsetType sl\_trailing\_offset\_type=TrailingOffsetType.PRICE, TimeInForce sl\_time\_in\_force=TimeInForce.GTC, ExecAlgorithmId sl\_exec\_algorithm\_id=None, dict sl\_exec\_algorithm\_params=None, list sl\_tags=None, ClientOrderId sl\_client\_order\_id=None) → [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)

Create a bracket order with optional entry of take-profit order types.

The stop-loss order will always be `STOP_MARKET`.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The entry orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The entry orders quantity (> 0).
    *   **quote\_quantity** (_bool_) – If order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **contingency\_type** (ContingencyType, default `OUO`) – The contingency type for the TP and SL bracket orders.
    *   **entry\_order\_type** (OrderType {`MARKET`, `LIMIT`, `LIMIT_IF_TOUCHED`, `MARKET_IF_TOUCHED`, `STOP_LIMIT`}, default `MARKET`) – The entry order type.
    *   **entry\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The entry order price (LIMIT).
    *   **entry\_trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The entry order trigger price (STOP).
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **time\_in\_force** (TimeInForce, default `GTC`) – The entry orders time in force.
    *   **entry\_post\_only** (_bool_ _,_ _default False_) – If the entry order will only provide liquidity (make a market).
    *   **entry\_exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The entry order execution algorithm ID.
    *   **entry\_exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **entry\_tags** (_list_ \*\[\*_str_ _\]_ _,_ _default_ _\[_ _"ENTRY"_ _\]_) – The custom user tags for the entry order.
    *   **entry\_client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
    *   **tp\_order\_type** (OrderType {`LIMIT`, `LIMIT_IF_TOUCHED`, `MARKET_IF_TOUCHED`}, default `LIMIT`) – The take-profit order type.
    *   **tp\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The take-profit child order price (LIMIT).
    *   **tp\_trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The take-profit child order trigger price (STOP).
    *   **tp\_trigger\_type** (_TriggerType_ _,_ _default ''DEFAULT''_) – The take-profit order’s trigger type
    *   **tp\_activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the take-profit order to become active.
    *   **tp\_trailing\_offset** (_Decimal_) – The trailing offset for the take-profit order’s trigger price (STOP).
    *   **tp\_trailing\_offset\_type** (TrailingOffsetType, default `PRICE`) – The trailing offset type for the take-profit order.
    *   **tp\_limit\_offset** (_Decimal_) – The trailing offset for the take-profit order’s price (LIMIT).
    *   **tp\_time\_in\_force** (TimeInForce, default `GTC`) – The take-profit orders time in force.
    *   **tp\_post\_only** (_bool_ _,_ _default False_) – If the take-profit order will only provide liquidity (make a market).
    *   **tp\_exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The take-profit order execution algorithm ID.
    *   **tp\_exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tp\_tags** (_list_ \*\[\*_str_ _\]_ _,_ _default_ _\[_ _"TAKE\_PROFIT"_ _\]_) – The custom user tags for the take-profit order.
    *   **tp\_client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
    *   **sl\_order\_type** (OrderType {`STOP_MARKET`, `TRAILING_STOP_MARKET`}, default `STOP_MARKET`) – The stop-loss order type.
    *   **sl\_trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The stop-loss child order trigger price (STOP).
    *   **sl\_trigger\_type** (_TriggerType_ _,_ _default ''DEFAULT''_) – The stop-loss order’s trigger type
    *   **sl\_activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the stop-loss order to become active.
    *   **sl\_trailing\_offset** (_Decimal_) – The trailing offset for the stoploss order’s trigger price (STOP).
    *   **sl\_trailing\_offset\_type** (TrailingOffsetType, default `PRICE`) – The trailing offset type for the stop-loss order.
    *   **sl\_time\_in\_force** (TimeInForce, default `GTC`) – The stop-loss orders time in force.
    *   **sl\_exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The stop-loss order execution algorithm ID.
    *   **sl\_exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **sl\_tags** (_list_ \*\[\*_str_ _\]_ _,_ _default_ _\[_ _"STOP\_LOSS"_ _\]_) – The custom user tags for the stop-loss order.
    *   **sl\_client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)

#### create\_list(self, list orders) → [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)

Return a new order list containing the given orders.

*   **Parameters:** **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders for the list.
*   **Return type:** [OrderList](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)
*   **Raises:** **ValueError** – If orders is empty.

#### generate\_client\_order\_id(self) → [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

Generate and return a new client order ID.

The identifier will be the next in the logical sequence.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

#### generate\_order\_list\_id(self) → [OrderListId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)

Generate and return a new order list ID.

The identifier will be the next in the logical sequence.

*   **Return type:** [OrderListId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)

#### get\_client\_order\_id\_count(self)

Return the client order ID count for the factory.

*   **Return type:** int

#### get\_order\_list\_id\_count(self)

Return the order list ID count for the factory.

*   **Return type:** int

#### limit(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, Price price, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [LimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.LimitOrder)

Create a new `LIMIT` order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders price.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **post\_only** (_bool_ _,_ _default False_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [LimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.LimitOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### limit\_if\_touched(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, Price price, Price trigger\_price, TriggerType trigger\_type=TriggerType.DEFAULT, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [LimitIfTouchedOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.LimitIfTouchedOrder)

Create a new `LIMIT_IF_TOUCHED` (LIT) conditional order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders limit price.
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders trigger stop price.
    *   **trigger\_type** (TriggerType, default `DEFAULT`) – The order trigger type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **post\_only** (_bool_ _,_ _default False_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [LimitIfTouchedOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.LimitIfTouchedOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### market(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=False, bool quote\_quantity=False, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [MarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketOrder)

Create a new `MARKET` order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `DAY`, `AT_THE_OPEN`, `AT_THE_CLOSE`}, default `GTC`) – The orders time in force. Often not applicable for market orders.
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [MarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `GTD`.

#### market\_if\_touched(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price, TriggerType trigger\_type=TriggerType.DEFAULT, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [MarketIfTouchedOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketIfTouchedOrder)

Create a new `MARKET_IF_TOUCHED` (MIT) conditional order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders trigger price (STOP).
    *   **trigger\_type** (TriggerType, default `DEFAULT`) – The order trigger type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [MarketIfTouchedOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketIfTouchedOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.

#### market\_to\_limit(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [MarketToLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketToLimitOrder)

Create a new `MARKET` order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **time\_in\_force** (TimeInForce {`GTC`, `GTD`, `IOC`, `FOK`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the limit order to display on the public book (iceberg).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [MarketToLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.MarketToLimitOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.

#### reset(self) → void

Reset the order factory.

All stateful fields are reset to their initial value.

#### set\_client\_order\_id\_count(self, int count) → void

Set the internal order ID generator count to the given count.

*   **Parameters:** **count** (_int_) – The count to set.

#### WARNING

System method (not intended to be called by user code).

#### set\_order\_list\_id\_count(self, int count) → void

Set the internal order list ID generator count to the given count.

*   **Parameters:** **count** (_int_) – The count to set.

#### WARNING

System method (not intended to be called by user code).

#### stop\_limit(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, Price price, Price trigger\_price, TriggerType trigger\_type=TriggerType.DEFAULT, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [StopLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.StopLimitOrder)

Create a new `STOP_LIMIT` conditional order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders limit price.
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders trigger stop price.
    *   **trigger\_type** (TriggerType, default `DEFAULT`) – The order trigger type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **post\_only** (_bool_ _,_ _default False_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [StopLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.StopLimitOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### stop\_market(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, Price trigger\_price, TriggerType trigger\_type=TriggerType.DEFAULT, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [StopMarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.StopMarketOrder)

Create a new `STOP_MARKET` conditional order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The orders trigger price (STOP).
    *   **trigger\_type** (TriggerType, default `DEFAULT`) – The order trigger type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [StopMarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.StopMarketOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.

#### strategy\_id

The order factories trading strategy ID.

*   **Returns:** StrategyId

#### trader\_id

The order factories trader ID.

*   **Returns:** TraderId

#### trailing\_stop\_limit(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, limit\_offset: Decimal, trailing\_offset: Decimal, Price price=None, Price activation\_price=None, Price trigger\_price=None, TriggerType trigger\_type=TriggerType.DEFAULT, TrailingOffsetType trailing\_offset\_type=TrailingOffsetType.PRICE, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool post\_only=False, bool reduce\_only=False, bool quote\_quantity=False, Quantity display\_qty=None, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [TrailingStopLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.TrailingStopLimitOrder)

Create a new `TRAILING_STOP_LIMIT` conditional order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **trailing\_offset** (_Decimal_) – The trailing offset for the trigger price (STOP).
    *   **limit\_offset** (_Decimal_) – The trailing offset for the order price (LIMIT).
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The order price (LIMIT). If `None` then will typically default to the delta of market price and limit\_offset.
    *   **activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the order to become active. If `None` then the order will be activated right after the order is accepted.
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The order trigger price (STOP). If `None` then will typically default to the delta of market price and trailing\_offset.
    *   **trigger\_type** (TriggerType, default `DEFAULT`) – The order trigger type.
    *   **trailing\_offset\_type** (TrailingOffsetType, default `PRICE`) – The order trailing offset type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **post\_only** (_bool_ _,_ _default False_) – If the order will only provide liquidity (make a market).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **display\_qty** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The quantity of the order to display on the public book (iceberg).
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **trigger\_instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _,_ _optional_) – The emulation trigger instrument ID for the order (if `None` then will be the instrument\_id).
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [TrailingStopLimitOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.TrailingStopLimitOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If trailing\_offset\_type is `NO_TRAILING_OFFSET`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.
    *   **ValueError** – If display\_qty is negative (< 0) or greater than quantity.

#### trailing\_stop\_market(self, InstrumentId instrument\_id, OrderSide order\_side, Quantity quantity, trailing\_offset: Decimal, Price activation\_price=None, Price trigger\_price=None, TriggerType trigger\_type=TriggerType.DEFAULT, TrailingOffsetType trailing\_offset\_type=TrailingOffsetType.PRICE, TimeInForce time\_in\_force=TimeInForce.GTC, datetime expire\_time=None, bool reduce\_only=False, bool quote\_quantity=False, TriggerType emulation\_trigger=TriggerType.NO\_TRIGGER, InstrumentId trigger\_instrument\_id=None, ExecAlgorithmId exec\_algorithm\_id=None, dict exec\_algorithm\_params=None, list tags=None, ClientOrderId client\_order\_id=None) → [TrailingStopMarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.TrailingStopMarketOrder)

Create a new `TRAILING_STOP_MARKET` conditional order.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The orders instrument ID.
    *   **order\_side** (OrderSide {`BUY`, `SELL`}) – The orders side.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)) – The orders quantity (> 0).
    *   **trailing\_offset** (_Decimal_) – The trailing offset for the trigger price (STOP).
    *   **activation\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The price for the order to become active. If `None` then the order will be activated right after the order is accepted.
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The order trigger price (STOP). If `None` then will typically default to the delta of market price and trailing\_offset.
    *   **trigger\_type** (TriggerType, default `DEFAULT`) – The order trigger type.
    *   **trailing\_offset\_type** (TrailingOffsetType, default `PRICE`) – The order trailing offset type.
    *   **time\_in\_force** (TimeInForce {`GTC`, `IOC`, `FOK`, `GTD`, `DAY`}, default `GTC`) – The orders time in force.
    *   **expire\_time** (_datetime_ _,_ _optional_) – The order expiration (for `GTD` orders).
    *   **reduce\_only** (_bool_ _,_ _default False_) – If the order carries the ‘reduce-only’ execution instruction.
    *   **quote\_quantity** (_bool_) – If the order quantity is denominated in the quote currency.
    *   **emulation\_trigger** (TriggerType, default `NO_TRIGGER`) – The type of market price trigger to use for local order emulation.
        *   `NO_TRIGGER` (default): Disables local emulation; orders are sent directly to the venue.
        *   `DEFAULT` (the same as `BID_ASK`): Enables local order emulation by triggering orders based on bid/ask prices. Additional trigger types are available. See the “Emulated Orders” section in the documentation for more details.
    *   **exec\_algorithm\_id** ([_ExecAlgorithmId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId) _,_ _optional_) – The execution algorithm ID for the order.
    *   **exec\_algorithm\_params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The execution algorithm parameters for the order.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The custom user tags for the order.
    *   **client\_order\_id** ([_ClientOrderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId) _,_ _optional_) – The custom client order ID for the order. If a client order ID is not provided then one will be generated by the factory.
*   **Return type:** [TrailingStopMarketOrder](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.TrailingStopMarketOrder)
*   **Raises:**
    *   **ValueError** – If quantity is not positive (> 0).
    *   **ValueError** – If trigger\_type is `NO_TRIGGER`.
    *   **ValueError** – If trailing\_offset\_type is `NO_TRAILING_OFFSET`.
    *   **ValueError** – If time\_in\_force is `AT_THE_OPEN` or `AT_THE_CLOSE`.
    *   **ValueError** – If time\_in\_force is `GTD` and expire\_time <= UNIX epoch.

#### use\_hyphens\_in\_client\_order\_ids

If hyphens should be used in generated client order ID values.

*   **Returns:** bool

#### use\_uuid\_client\_order\_ids

If UUID4’s should be used for client order ID values.

*   **Returns:** bool

## Component

## Class: Clock

Bases: `object`

The base class for all clocks.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### cancel\_timer(self, str name) → void

Cancel the timer corresponding to the given label.

*   **Parameters:** **name** (_str_) – The name for the timer to cancel.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not an active timer name for this clock.

#### cancel\_timers(self) → void

Cancel all timers.

#### local\_now(self, tzinfo tz=None) → datetime

Return the current datetime of the clock in the given local timezone.

*   **Parameters:** **tz** (_tzinfo_ _,_ _optional_) – The local timezone (if None the system local timezone is assumed for the target timezone).
*   **Returns:** tz-aware in local timezone.
*   **Return type:** datetime

#### next\_time\_ns(self, str name) → uint64\_t

Find a particular timer.

*   **Parameters:** **name** (_str_) – The name of the timer.
*   **Return type:** uint64\_t
*   **Raises:** **ValueError** – If name is not a valid string.

#### register\_default\_handler(self, handler: Callable\[\[[TimeEvent](#nautilus_trader.common.component.TimeEvent)\], None\]) → void

Register the given handler as the clocks default handler.

*   **Parameters:** **handler** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_) – The handler to register.
*   **Raises:** **TypeError** – If handler is not of type Callable.

#### set\_time\_alert(self, str name, datetime alert\_time, callback: Callable\[\[TimeEvent\], None\] = None, bool override=False, bool allow\_past=True) → void

Set a time alert for the given time.

When the time is reached the handler will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the alert (must be unique for this clock).
    *   **alert\_time** (_datetime_) – The time for the alert.
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **override** (_bool_ _,_ _default False_) – If override is set to True an alert with a given name can be overwritten if it exists already.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows an alert\_time in the past and adjusts it to the current time for immediate firing. If False, raises an error when the alert\_time is in the past, requiring it to be in the future.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **TypeError** – If handler is not of type Callable or `None`.
    *   **ValueError** – If handler is `None` and no default handler is registered.

#### WARNING

If alert\_time is in the past or at current time, then an immediate time event will be generated (rather than being invalid and failing a condition check).

#### set\_time\_alert\_ns(self, str name, uint64\_t alert\_time\_ns, callback: Callable\[\[TimeEvent\], None\] = None, bool allow\_past=True) → void

Set a time alert for the given time.

When the time is reached the handler will be passed the TimeEvent containing the timers unique name. If no callback is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the alert (must be unique for this clock).
    *   **alert\_time\_ns** (_uint64\_t_) – The UNIX timestamp (nanoseconds) for the alert.
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows an alert\_time\_ns in the past and adjusts it to the current time for immediate firing. If False, panics when the alert\_time\_ns is in the past, requiring it to be in the future.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **ValueError** – If name is not unique for this clock.
    *   **TypeError** – If callback is not of type Callable or `None`.
    *   **ValueError** – If callback is `None` and no default handler is registered.

#### WARNING

If alert\_time\_ns is in the past or at current time, then an immediate time event will be generated (rather than being invalid and failing a condition check).

#### set\_timer(self, str name, timedelta interval, datetime start\_time=None, datetime stop\_time=None, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True, bool fire\_immediately=False) → void

Set a timer to run.

The timer will run from the start time (optionally until the stop time). When the intervals are reached the handlers will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the timer (must be unique for this clock).
    *   **interval** (_timedelta_) – The time interval for the timer.
    *   **start\_time** (_datetime_ _,_ _optional_) – The start time for the timer (if None then starts immediately).
    *   **stop\_time** (_datetime_ _,_ _optional_) – The stop time for the timer (if None then repeats indefinitely).
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows timers where the next event time may be in the past. If False, raises an error when the next event time would be in the past.
    *   **fire\_immediately** (_bool_ _,_ _default False_) – If True, the timer will fire immediately at the start time, then fire again after each interval. If False, the timer will fire after the first interval has elapsed (default behavior).
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **ValueError** – If interval is not positive (> 0).
    *   **ValueError** – If stop\_time is not `None` and stop\_time < time now.
    *   **ValueError** – If stop\_time is not `None` and start\_time + interval > stop\_time.
    *   **TypeError** – If handler is not of type Callable or `None`.
    *   **ValueError** – If handler is `None` and no default handler is registered.

#### set\_timer\_ns(self, str name, uint64\_t interval\_ns, uint64\_t start\_time\_ns, uint64\_t stop\_time\_ns, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True, bool fire\_immediately=False) → void

Set a timer to run.

The timer will run from the start time until the stop time. When the intervals are reached the handlers will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the timer (must be unique for this clock).
    *   **interval\_ns** (_uint64\_t_) – The time interval (nanoseconds) for the timer.
    *   **start\_time\_ns** (_uint64\_t_) – The start UNIX timestamp (nanoseconds) for the timer.
    *   **stop\_time\_ns** (_uint64\_t_) – The stop UNIX timestamp (nanoseconds) for the timer.
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows timers where the next event time may be in the past. If False, raises an error when the next event time would be in the past.
    *   **fire\_immediately** (_bool_ _,_ _default False_) – If True, the timer will fire immediately at the start time, then fire again after each interval. If False, the timer will fire after the first interval has elapsed (default behavior).
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **ValueError** – If interval is not positive (> 0).
    *   **ValueError** – If stop\_time is not `None` and stop\_time < time now.
    *   **ValueError** – If stop\_time is not `None` and start\_time + interval > stop\_time.
    *   **TypeError** – If callback is not of type Callable or `None`.
    *   **ValueError** – If callback is `None` and no default handler is registered.

#### timer\_count

int

Return the count of _active_ timers running in the clock.

*   **Return type:** int
*   **Type:** Clock.timer\_count

#### timer\_names

list\[str\]

Return the names of _active_ timers running in the clock.

*   **Return type:** list\[str\]
*   **Type:** Clock.timer\_names

#### timestamp(self) → double

Return the current UNIX timestamp in seconds.

*   **Return type:** double

#### timestamp\_ms(self) → uint64\_t

Return the current UNIX timestamp in milliseconds (ms).

*   **Return type:** uint64\_t

#### timestamp\_ns(self) → uint64\_t

Return the current UNIX timestamp in nanoseconds (ns).

*   **Return type:** uint64\_t

#### timestamp\_us(self) → uint64\_t

Return the current UNIX timestamp in microseconds (μs).

*   **Return type:** uint64\_t

#### utc\_now(self) → datetime

Return the current time (UTC).

*   **Returns:** The current tz-aware UTC time of the clock.
*   **Return type:** datetime

## Class: Component

Bases: `object`

Component(Clock clock, TraderId trader\_id=None, Identifier component\_id=None, str component\_name=None, MessageBus msgbus=None, config: NautilusConfig | None = None)

The base class for all system components.

A component is not considered initialized until a message bus is registered (this either happens when one is passed to the constructor, or when registered with a trader).

Thus, if the component does not receive a message bus through the constructor, then it will be in a `PRE_INITIALIZED` state, otherwise if one is passed then it will be in an `INITIALIZED` state.

*   **Parameters:**
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the component.
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId) _,_ _optional_) – The trader ID associated with the component.
    *   **component\_id** ([_Identifier_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Identifier) _,_ _optional_) – The component ID. If `None` is passed then the identifier will be taken from type(self)._\_name_\_.
    *   **component\_name** (_str_ _,_ _optional_) – The custom component name.
    *   **msgbus** ([_MessageBus_](#nautilus_trader.common.component.MessageBus) _,_ _optional_) – The message bus for the component (required before initialized).
    *   **config** ([_NautilusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.NautilusConfig) _,_ _optional_) – The configuration for the component.
*   **Raises:**
    *   **ValueError** – If component\_name is not a valid string.
    *   **TypeError** – If config is not of type NautilusConfig.

#### WARNING

This class should not be used directly, but through a concrete subclass.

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

#### trader\_id

The trader ID associated with the component.

*   **Returns:** TraderId

#### type

The components type.

*   **Returns:** type

## Class: ComponentFSMFactory

Bases: `object`

Provides a generic component Finite-State Machine.

### _static_ get\_state\_transition\_table() → dict

The default state transition table.

*   **Returns:** C Enums.
*   **Return type:** dict\[int, int\]

## Class: LiveClock

Bases: [`Clock`](#nautilus_trader.common.component.Clock)

LiveClock()

Provides a monotonic clock for live trading.

All times are tz-aware UTC.

*   **Parameters:** **loop** (_asyncio.AbstractEventLoop_) – The event loop for the clocks timers.

#### cancel\_timer(self, str name) → void

#### cancel\_timers(self) → void

#### local\_now(self, tzinfo tz=None) → datetime

Return the current datetime of the clock in the given local timezone.

*   **Parameters:** **tz** (_tzinfo_ _,_ _optional_) – The local timezone (if None the system local timezone is assumed for the target timezone).
*   **Returns:** tz-aware in local timezone.
*   **Return type:** datetime

#### next\_time\_ns(self, str name) → uint64\_t

#### register\_default\_handler(self, callback: Callable\[\[[TimeEvent](#nautilus_trader.common.component.TimeEvent)\], None\]) → void

#### set\_time\_alert(self, str name, datetime alert\_time, callback: Callable\[\[TimeEvent\], None\] = None, bool override=False, bool allow\_past=True) → void

Set a time alert for the given time.

When the time is reached the handler will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the alert (must be unique for this clock).
    *   **alert\_time** (_datetime_) – The time for the alert.
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **override** (_bool_ _,_ _default False_) – If override is set to True an alert with a given name can be overwritten if it exists already.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows an alert\_time in the past and adjusts it to the current time for immediate firing. If False, raises an error when the alert\_time is in the past, requiring it to be in the future.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **TypeError** – If handler is not of type Callable or `None`.
    *   **ValueError** – If handler is `None` and no default handler is registered.

#### WARNING

If alert\_time is in the past or at current time, then an immediate time event will be generated (rather than being invalid and failing a condition check).

#### set\_time\_alert\_ns(self, str name, uint64\_t alert\_time\_ns, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True) → void

#### set\_timer(self, str name, timedelta interval, datetime start\_time=None, datetime stop\_time=None, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True, bool fire\_immediately=False) → void

Set a timer to run.

The timer will run from the start time (optionally until the stop time). When the intervals are reached the handlers will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the timer (must be unique for this clock).
    *   **interval** (_timedelta_) – The time interval for the timer.
    *   **start\_time** (_datetime_ _,_ _optional_) – The start time for the timer (if None then starts immediately).
    *   **stop\_time** (_datetime_ _,_ _optional_) – The stop time for the timer (if None then repeats indefinitely).
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows timers where the next event time may be in the past. If False, raises an error when the next event time would be in the past.
    *   **fire\_immediately** (_bool_ _,_ _default False_) – If True, the timer will fire immediately at the start time, then fire again after each interval. If False, the timer will fire after the first interval has elapsed (default behavior).
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **ValueError** – If interval is not positive (> 0).
    *   **ValueError** – If stop\_time is not `None` and stop\_time < time now.
    *   **ValueError** – If stop\_time is not `None` and start\_time + interval > stop\_time.
    *   **TypeError** – If handler is not of type Callable or `None`.
    *   **ValueError** – If handler is `None` and no default handler is registered.

#### set\_timer\_ns(self, str name, uint64\_t interval\_ns, uint64\_t start\_time\_ns, uint64\_t stop\_time\_ns, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True, bool fire\_immediately=False) → void

#### timer\_count

int

*   **Type:** LiveClock.timer\_count

#### timer\_names

list\[str\]

*   **Type:** LiveClock.timer\_names

#### timestamp(self) → double

#### timestamp\_ms(self) → uint64\_t

#### timestamp\_ns(self) → uint64\_t

#### timestamp\_us(self) → uint64\_t

#### utc\_now(self) → datetime

Return the current time (UTC).

*   **Returns:** The current tz-aware UTC time of the clock.
*   **Return type:** datetime

## Class: LogGuard

Bases: `object`

Provides a LogGuard which serves as a token to signal the initialization of the logging subsystem. It also ensures that the global logger is flushed of any buffered records when the instance is destroyed.

## Class: Logger

Bases: `object`

Logger(str name) -> None

Provides a logger adapter into the logging subsystem.

*   **Parameters:** **name** (_str_) – The name of the logger. This will appear within each log line.

#### debug(self, str message, LogColor color=LogColor.NORMAL) → void

Log the given DEBUG level message.

*   **Parameters:**
    *   **message** (_str_) – The log message text (valid UTF-8).
    *   **color** (_LogColor_ _,_ _optional_) – The log message color.

#### error(self, str message, LogColor color=LogColor.RED) → void

Log the given ERROR level message.

*   **Parameters:**
    *   **message** (_str_) – The log message text (valid UTF-8).
    *   **color** (_LogColor_ _,_ _optional_) – The log message color.

#### exception(self, str message, ex) → void

Log the given exception including stack trace information.

*   **Parameters:**
    *   **message** (_str_) – The log message text (valid UTF-8).
    *   **ex** (_Exception_) – The exception to log.

#### info(self, str message, LogColor color=LogColor.NORMAL) → void

Log the given INFO level message.

*   **Parameters:**
    *   **message** (_str_) – The log message text (valid UTF-8).
    *   **color** (_LogColor_ _,_ _optional_) – The log message color.

#### name

str

Return the name of the logger.

*   **Return type:** str
*   **Type:** Logger.name

#### warning(self, str message, LogColor color=LogColor.YELLOW) → void

Log the given WARNING level message.

*   **Parameters:**
    *   **message** (_str_) – The log message text (valid UTF-8).
    *   **color** (_LogColor_ _,_ _optional_) – The log message color.

## Class: MessageBus

Bases: `object`

MessageBus(TraderId trader\_id, Clock clock, UUID4 instance\_id=None, str name=None, Serializer serializer=None, database: nautilus\_pyo3.RedisMessageBusDatabase | None = None, config: Any | None = None) -> None

Provides a generic message bus to facilitate various messaging patterns.

The bus provides both a producer and consumer API for Pub/Sub, Req/Rep, as well as direct point-to-point messaging to registered endpoints.

Pub/Sub wildcard patterns for hierarchical topics are possible: : - \* asterisk represents one or more characters in a pattern.

*   ? question mark represents a single character in a pattern.

Given a topic and pattern potentially containing wildcard characters, i.e. \* and ?, where ? can match any single character in the topic, and \* can match any number of characters including zero characters.

The asterisk in a wildcard matches any character zero or more times. For example, comp\* matches anything beginning with comp which means comp, complete, and computer are all matched.

A question mark matches a single character once. For example, c?mp matches camp and comp. The question mark can also be used more than once. For example, c??p would match both of the above examples and coop.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID associated with the message bus.
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the message bus.
    *   **name** (_str_ _,_ _optional_) – The custom name for the message bus.
    *   **serializer** ([_Serializer_](/docs/latest/api_reference/serialization#nautilus_trader.serialization.base.Serializer) _,_ _optional_) – The serializer for database operations.
    *   **database** (_nautilus\_pyo3.RedisMessageBusDatabase_ _,_ _optional_) – The backing database for the message bus.
    *   **config** ([_MessageBusConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.MessageBusConfig) _,_ _optional_) – The configuration for the message bus.
*   **Raises:** **ValueError** – If name is not `None` and not a valid string.

#### WARNING

This message bus is not thread-safe and must be called from the same thread as the event loop.

#### add\_listener(self, listener: nautilus\_pyo3.MessageBusListener) → void

Adds the given listener to the message bus.

*   **Parameters:** **listener** (_nautilus\_pyo3.MessageBusListener_) – The listener to add.

#### add\_streaming\_type(self, type cls) → void

Register the given type for external->internal message bus streaming.

*   **Parameters:** **type** (_cls_) – The type to add for streaming.

#### deregister(self, str endpoint, handler: Callable\[\[Any\], None\]) → void

Deregister the given handler from the endpoint address.

*   **Parameters:**
    *   **endpoint** (_str_) – The endpoint address to deregister.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler to deregister.
*   **Raises:**
    *   **ValueError** – If endpoint is not a valid string.
    *   **ValueError** – If handler is not of type Callable.
    *   **KeyError** – If endpoint is not registered.
    *   **ValueError** – If handler is not registered at the endpoint.

#### dispose(self) → void

Dispose of the message bus which will close the internal channel and thread.

#### endpoints(self) → list

Return all endpoint addresses registered with the message bus.

*   **Return type:** list\[str\]

#### has\_backing

If the message bus has a database backing.

*   **Returns:** bool

#### has\_subscribers(self, str pattern=None) → bool

If the message bus has subscribers for the give topic pattern.

*   **Parameters:** **pattern** (_str_ _,_ _optional_) – The topic filter. May include wildcard characters \* and ?. If `None` then query is for **all** topics.
*   **Return type:** bool

#### is\_pending\_request(self, UUID4 request\_id) → bool

Return if the given request\_id is still pending a response.

*   **Parameters:** **request\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The request ID to check (to match the correlation\_id).
*   **Return type:** bool

#### is\_streaming\_type(self, type cls) → bool

Return whether the given type has been registered for external message streaming.

*   **Returns:** True if registered, else False.
*   **Return type:** bool

#### is\_subscribed(self, str topic, handler: Callable\[\[Any\], None\]) → bool

Return if topic and handler is subscribed to the message bus.

Does not consider any previous priority.

*   **Parameters:**
    *   **topic** (_str_) – The topic of the subscription.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler of the subscription.
*   **Return type:** bool

#### pub\_count

The count of messages published by the bus.

*   **Returns:** uint64\_t

#### publish(self, str topic, msg: Any, bool external\_pub=True) → void

Publish the given message for the given topic.

Subscription handlers will receive the message in priority order (highest first).

*   **Parameters:**
    *   **topic** (_str_) – The topic to publish on.
    *   **msg** (_object_) – The message to publish.
    *   **external\_pub** (_bool_ _,_ _default True_) – If the message should also be published externally.

#### register(self, str endpoint, handler: Callable\[\[Any\], None\]) → void

Register the given handler to receive messages at the endpoint address.

*   **Parameters:**
    *   **endpoint** (_str_) – The endpoint address to register.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the registration.
*   **Raises:**
    *   **ValueError** – If endpoint is not a valid string.
    *   **ValueError** – If handler is not of type Callable.
    *   **KeyError** – If endpoint already registered.

#### req\_count

The count of requests processed by the bus.

*   **Returns:** uint64\_t

#### request(self, str endpoint, Request request) → void

Handle the given request.

Will log an error if the correlation ID already exists.

*   **Parameters:**
    *   **endpoint** (_str_) – The endpoint address to send the request to.
    *   **request** ([_Request_](/docs/latest/api_reference/core#nautilus_trader.core.Request)) – The request to handle.

#### res\_count

The count of responses processed by the bus.

*   **Returns:** uint64\_t

#### response(self, Response response) → void

Handle the given response.

Will log an error if the correlation ID is not found.

*   **Parameters:** **response** ([_Response_](/docs/latest/api_reference/core#nautilus_trader.core.Response)) – The response to handle

#### send(self, str endpoint, msg: Any) → void

Send the given message to the given endpoint address.

*   **Parameters:**
    *   **endpoint** (_str_) – The endpoint address to send the message to.
    *   **msg** (_object_) – The message to send.

#### sent\_count

The count of messages sent through the bus.

*   **Returns:** uint64\_t

#### serializer

The serializer for the bus.

*   **Returns:** Serializer

#### streaming\_types(self) → set

Return all types registered for external streaming -> internal publishing.

*   **Return type:** set\[type\]

#### subscribe(self, str topic, handler: Callable\[\[Any\], None\], int priority=0) → void

Subscribe to the given message topic with the given callback handler.

*   **Parameters:**
    *   **topic** (_str_) – The topic for the subscription. May include wildcard characters \* and ?.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.
    *   **priority** (_int_ _,_ _optional_) – The priority for the subscription. Determines the ordering of handlers receiving messages being processed, higher priority handlers will receive messages prior to lower priority handlers.
*   **Raises:**
    *   **ValueError** – If topic is not a valid string.
    *   **ValueError** – If handler is not of type Callable.

#### WARNING

Assigning priority handling is an advanced feature which _shouldn’t normally be needed by most users_. **Only assign a higher priority to the subscription if you are certain of what you’re doing**. If an inappropriate priority is assigned then the handler may receive messages before core system components have been able to process necessary calculations and produce potential side effects for logically sound behavior.

#### subscriptions(self, str pattern=None) → list

Return all subscriptions matching the given topic pattern.

*   **Parameters:** **pattern** (_str_ _,_ _optional_) – The topic pattern filter. May include wildcard characters \* and ?. If `None` then query is for **all** topics.
*   **Return type:** list\[[Subscription](#nautilus_trader.common.component.Subscription)\]

#### topics(self) → list

Return all topics with active subscribers.

*   **Return type:** list\[str\]

#### trader\_id

The trader ID associated with the bus.

*   **Returns:** TraderId

#### unsubscribe(self, str topic, handler: Callable\[\[Any\], None\]) → void

Unsubscribe the given callback handler from the given message topic.

*   **Parameters:**
    *   **topic** (_str_ _,_ _optional_) – The topic to unsubscribe from. May include wildcard characters \* and ?.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.
*   **Raises:**
    *   **ValueError** – If topic is not a valid string.
    *   **ValueError** – If handler is not of type Callable.

## Class: Subscription

Bases: `object`

Subscription(str topic, handler: Callable\[\[Any\], None\], int priority=0)

Represents a subscription to a particular topic.

This is an internal class intended to be used by the message bus to organize topics and their subscribers.

*   **Parameters:**
    *   **topic** (_str_) – The topic for the subscription. May include wildcard characters \* and ?.
    *   **handler** (_Callable_ _\[_ \*\[\*_Message_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.
    *   **priority** (_int_) – The priority for the subscription.
*   **Raises:**
    *   **ValueError** – If topic is not a valid string.
    *   **ValueError** – If handler is not of type Callable.
    *   **ValueError** – If priority is negative (< 0).

#### handler

The handler for the subscription.

*   **Returns:** Callable

#### priority

The priority for the subscription.

*   **Returns:** int

#### topic

The topic for the subscription.

*   **Returns:** str

## Class: TestClock

Bases: [`Clock`](#nautilus_trader.common.component.Clock)

TestClock()

Provides a monotonic clock for backtesting and unit testing.

#### advance\_time(self, uint64\_t to\_time\_ns, bool set\_time=True) → list

Advance the clocks time to the given to\_time\_ns.

*   **Parameters:**
    *   **to\_time\_ns** (_uint64\_t_) – The UNIX timestamp (nanoseconds) to advance the clock to.
    *   **set\_time** (_bool_) – If the clock should also be set to the given to\_time\_ns.
*   **Returns:** Sorted chronologically.
*   **Return type:** list\[[TimeEventHandler](#nautilus_trader.common.component.TimeEventHandler)\]
*   **Raises:** **ValueError** – If to\_time\_ns is < the clocks current time.

#### cancel\_timer(self, str name) → void

#### cancel\_timers(self) → void

#### local\_now(self, tzinfo tz=None) → datetime

Return the current datetime of the clock in the given local timezone.

*   **Parameters:** **tz** (_tzinfo_ _,_ _optional_) – The local timezone (if None the system local timezone is assumed for the target timezone).
*   **Returns:** tz-aware in local timezone.
*   **Return type:** datetime

#### next\_time\_ns(self, str name) → uint64\_t

#### register\_default\_handler(self, callback: Callable\[\[[TimeEvent](#nautilus_trader.common.component.TimeEvent)\], None\]) → void

#### set\_time(self, uint64\_t to\_time\_ns) → void

Set the clocks datetime to the given time (UTC).

*   **Parameters:** **to\_time\_ns** (_uint64\_t_) – The UNIX timestamp (nanoseconds) to set.

#### set\_time\_alert(self, str name, datetime alert\_time, callback: Callable\[\[TimeEvent\], None\] = None, bool override=False, bool allow\_past=True) → void

Set a time alert for the given time.

When the time is reached the handler will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the alert (must be unique for this clock).
    *   **alert\_time** (_datetime_) – The time for the alert.
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **override** (_bool_ _,_ _default False_) – If override is set to True an alert with a given name can be overwritten if it exists already.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows an alert\_time in the past and adjusts it to the current time for immediate firing. If False, raises an error when the alert\_time is in the past, requiring it to be in the future.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **TypeError** – If handler is not of type Callable or `None`.
    *   **ValueError** – If handler is `None` and no default handler is registered.

#### WARNING

If alert\_time is in the past or at current time, then an immediate time event will be generated (rather than being invalid and failing a condition check).

#### set\_time\_alert\_ns(self, str name, uint64\_t alert\_time\_ns, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True) → void

#### set\_timer(self, str name, timedelta interval, datetime start\_time=None, datetime stop\_time=None, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True, bool fire\_immediately=False) → void

Set a timer to run.

The timer will run from the start time (optionally until the stop time). When the intervals are reached the handlers will be passed the TimeEvent containing the timers unique name. If no handler is passed then the default handler (if registered) will receive the TimeEvent.

*   **Parameters:**
    *   **name** (_str_) – The name for the timer (must be unique for this clock).
    *   **interval** (_timedelta_) – The time interval for the timer.
    *   **start\_time** (_datetime_ _,_ _optional_) – The start time for the timer (if None then starts immediately).
    *   **stop\_time** (_datetime_ _,_ _optional_) – The stop time for the timer (if None then repeats indefinitely).
    *   **callback** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_ _,_ _optional_) – The callback to receive time events.
    *   **allow\_past** (_bool_ _,_ _default True_) – If True, allows timers where the next event time may be in the past. If False, raises an error when the next event time would be in the past.
    *   **fire\_immediately** (_bool_ _,_ _default False_) – If True, the timer will fire immediately at the start time, then fire again after each interval. If False, the timer will fire after the first interval has elapsed (default behavior).
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **KeyError** – If name is not unique for this clock.
    *   **ValueError** – If interval is not positive (> 0).
    *   **ValueError** – If stop\_time is not `None` and stop\_time < time now.
    *   **ValueError** – If stop\_time is not `None` and start\_time + interval > stop\_time.
    *   **TypeError** – If handler is not of type Callable or `None`.
    *   **ValueError** – If handler is `None` and no default handler is registered.

#### set\_timer\_ns(self, str name, uint64\_t interval\_ns, uint64\_t start\_time\_ns, uint64\_t stop\_time\_ns, callback: Callable\[\[TimeEvent\], None\] | None = None, bool allow\_past=True, bool fire\_immediately=False) → void

#### timer\_count

int

*   **Type:** TestClock.timer\_count

#### timer\_names

list\[str\]

*   **Type:** TestClock.timer\_names

#### timestamp(self) → double

#### timestamp\_ms(self) → uint64\_t

#### timestamp\_ns(self) → uint64\_t

#### timestamp\_us(self) → uint64\_t

#### utc\_now(self) → datetime

Return the current time (UTC).

*   **Returns:** The current tz-aware UTC time of the clock.
*   **Return type:** datetime

## Class: Throttler

Bases: `object`

Throttler(str name, int limit, timedelta interval, Clock clock, output\_send: Callable\[\[Any\], None\], output\_drop: Callable\[\[Any\], None\] | None = None) -> None

Provides a generic throttler which can either buffer or drop messages.

Will throttle messages to the given maximum limit-interval rate. If an output\_drop handler is provided, then will drop messages which would exceed the rate limit. Otherwise will buffer messages until within the rate limit, then send.

*   **Parameters:**
    *   **name** (_str_) – The unique name of the throttler.
    *   **limit** (_int_) – The limit setting for the throttling.
    *   **interval** (_timedelta_) – The interval setting for the throttling.
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the throttler.
    *   **output\_send** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The output handler to send messages from the throttler.
    *   **output\_drop** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_ _,_ _optional_) – The output handler to drop messages from the throttler. If `None` then messages will be buffered.
*   **Raises:**
    *   **ValueError** – If name is not a valid string.
    *   **ValueError** – If limit is not positive (> 0).
    *   **ValueError** – If interval is not positive (> 0).
    *   **ValueError** – If output\_send is not of type Callable.
    *   **ValueError** – If output\_drop is not of type Callable or `None`.

#### WARNING

This throttler is not thread-safe and must be called from the same thread as the event loop.

The internal buffer queue is unbounded and so a bounded queue should be upstream.

#### interval

The interval for the throttler rate.

*   **Returns:** timedelta

#### is\_limiting

If the throttler is currently limiting messages (buffering or dropping).

*   **Returns:** bool

#### limit

The limit for the throttler rate.

*   **Returns:** int

#### name

The name of the throttler.

*   **Returns:** str

#### qsize

int

Return the qsize of the internal buffer.

*   **Return type:** int
*   **Type:** Throttler.qsize

#### recv\_count

If count of messages received by the throttler.

*   **Returns:** int

#### reset(self) → void

Reset the state of the throttler.

#### send(self, msg) → void

Send the given message through the throttler.

*   **Parameters:** **msg** (_object_) – The message to send.

#### sent\_count

If count of messages sent from the throttler.

*   **Returns:** int

#### used(self) → double

Return the percentage of maximum rate currently used.

*   **Returns:** \[0, 1.0\].
*   **Return type:** double

## Class: TimeEvent

Bases: [`Event`](/docs/latest/api_reference/core#nautilus_trader.core.message.Event)

TimeEvent(str name, UUID4 event\_id, uint64\_t ts\_event, uint64\_t ts\_init)

Represents a time event occurring at the event timestamp.

*   **Parameters:**
    *   **name** (_str_) – The event name.
    *   **event\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The event ID.
    *   **ts\_event** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the time event occurred.
    *   **ts\_init** (_uint64\_t_) – UNIX timestamp (nanoseconds) when the object was initialized.

#### id

UUID4

The event message identifier.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)
*   **Type:** TimeEvent.id

#### name

str

Return the name of the time event.

*   **Return type:** str
*   **Type:** TimeEvent.name

#### ts\_event

int

UNIX timestamp (nanoseconds) when the event occurred.

*   **Return type:** int
*   **Type:** TimeEvent.ts\_event

#### ts\_init

int

UNIX timestamp (nanoseconds) when the object was initialized.

*   **Return type:** int
*   **Type:** TimeEvent.ts\_init

## Class: TimeEventHandler

Bases: `object`

TimeEventHandler(TimeEvent event, handler: Callable\[\[TimeEvent\], None\]) -> None

Represents a time event with its associated handler.

*   **Parameters:**
    *   **event** ([_TimeEvent_](#nautilus_trader.common.component.TimeEvent)) – The time event to handle
    *   **handler** (_Callable_ _\[_ _\[_[_TimeEvent_](#nautilus_trader.common.component.TimeEvent) _\]_ _,_ _None_ _\]_) – The handler to call.

#### event

The handlers event.

*   **Returns:** TimeEvent

#### handle(self) → void

Call the handler with the contained time event.

### component\_state\_from\_str(str value) → ComponentState

### component\_state\_to\_str(ComponentState value) → str

### component\_trigger\_from\_str(str value) → ComponentTrigger

### component\_trigger\_to\_str(ComponentTrigger value) → str

### create\_pyo3\_conversion\_wrapper(callback) → Callable

### deregister\_component\_clock(UUID4 instance\_id, Clock clock) → void

### flush\_logger() → void

### init\_logging(TraderId trader\_id=None, str machine\_id=None, UUID4 instance\_id=None, LogLevel level\_stdout=LogLevel.INFO, LogLevel level\_file=LogLevel.OFF, str directory=None, str file\_name=None, str file\_format=None, dict component\_levels=None, bool log\_components\_only=False, bool colors=True, bool bypass=False, bool print\_config=False, uint64\_t max\_file\_size=0, uint32\_t max\_backup\_count=5) → [LogGuard](#nautilus_trader.common.component.LogGuard)

Initialize the logging subsystem.

Provides an interface into the logging subsystem implemented in Rust.

This function should only be called once per process, at the beginning of the application run. Subsequent calls will raise a RuntimeError, as there can only be one LogGuard per initialized system.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId) _,_ _optional_) – The trader ID for the logger.
    *   **machine\_id** (_str_ _,_ _optional_) – The machine ID.
    *   **instance\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4) _,_ _optional_) – The instance ID.
    *   **level\_stdout** (LogLevel, default `INFO`) – The minimum log level to write to stdout.
    *   **level\_file** (LogLevel, default `OFF`) – The minimum log level to write to a file.
    *   **directory** (_str_ _,_ _optional_) – The path to the log file directory. If `None` then will write to the current working directory.
    *   **file\_name** (_str_ _,_ _optional_) – The custom log file name (will use a ‘.log’ suffix for plain text or ‘.json’ for JSON). If `None` will not log to a file.
    *   **file\_format** (_str { 'JSON' }_ _,_ _optional_) – The log file format. If `None` (default) then will log in plain text. If set to ‘JSON’ then logs will be in JSON format.
    *   **component\_levels** (_dict_ \*\[\*_str_ _,_ _str_ _\]_ _,_ _optional_) – The additional per component log level filters, where keys are component IDs as strings (e.g. actor/strategy IDs) and values are log level strings (case-insensitive).
    *   **log\_components\_only** (_bool_ _,_ _default False_) – If only components with explicit component-level filters should be logged. When enabled, only log messages from components that have been explicitly configured in component\_levels will be output.
    *   **colors** (_bool_ _,_ _default True_) – If ANSI codes should be used to produce colored log lines.
    *   **bypass** (_bool_ _,_ _default False_) – If the output for the core logging subsystem is bypassed (useful for logging tests).
    *   **print\_config** (_bool_ _,_ _default False_) – If the core logging configuration should be printed to stdout on initialization.
    *   **max\_file\_size** (_uint64\_t_ _,_ _default 0_) – The maximum size of log files in bytes before rotation occurs. If set to 0, file rotation is disabled.
    *   **max\_backup\_count** (_uint32\_t_ _,_ _default 5_) – The maximum number of backup log files to keep when rotating.
*   **Return type:** [LogGuard](#nautilus_trader.common.component.LogGuard)
*   **Raises:** **RuntimeError** – If the logging subsystem has already been initialized.

### is\_backtest\_force\_stop() → bool

### is\_logging\_initialized() → bool

### is\_logging\_pyo3() → bool

### is\_matching\_py(str topic, str pattern) → bool

### log\_color\_from\_str(str value) → LogColor

### log\_color\_to\_str(LogColor value) → str

### log\_header(TraderId trader\_id, str machine\_id, UUID4 instance\_id, str component) → void

### log\_level\_from\_str(str value) → LogLevel

### log\_level\_to\_str(LogLevel value) → str

### log\_sysinfo(str component) → void

### register\_component\_clock(UUID4 instance\_id, Clock clock) → void

### remove\_instance\_component\_clocks(UUID4 instance\_id) → void

### set\_backtest\_force\_stop(bool value) → void

### set\_logging\_pyo3(bool value) → void

## Executor

## Class: TaskId

Bases: `object`

Represents a unique identifier for a task managed by the ActorExecutor.

This ID can be associated with a task that is either queued for execution or actively executing as an asyncio.Future.

#### value _: str_

### _classmethod_ create() → [TaskId](#nautilus_trader.common.executor.TaskId)

Create and return a new task identifier with a UUID v4 value.

*   **Return type:** [TaskId](#nautilus_trader.common.executor.TaskId)

## Class: ActorExecutor

Bases: `object`

Provides an executor for Actor and Strategy classes.

The executor is designed to handle asynchronous tasks for Actor and Strategy classes. This custom executor queues and executes tasks within a given event loop and is tailored for single-threaded applications.

The ActorExecutor maintains its internal state to manage both queued and active tasks, providing facilities for scheduling, cancellation, and monitoring. It can be used to create more controlled execution flows within complex asynchronous systems.

*   **Parameters:**
    *   **loop** (_AbstractEventLoop_) – The event loop for the application.
    *   **executor** (_Executor_) – The inner executor to register.
    *   **logger** ([_Logger_](#nautilus_trader.common.component.Logger) _,_ _optional_) – The logger for the executor.

#### WARNING

This executor is not fully thread-safe. Only queue\_for\_executor can be safely called from other threads. All other methods (cancel\_task, get\_future, reset, etc.) must be invoked from the same thread in which the executor was created (the event loop thread).

#### reset() → None

Reset the executor.

This will cancel all queued and active tasks, and drain the internal queue without executing those tasks.

#### get\_future(task\_id: [TaskId](#nautilus_trader.common.executor.TaskId)) → Future | None

Return the executing Future with the given task\_id (if found).

*   **Parameters:** **task\_id** ([_TaskId_](#nautilus_trader.common.executor.TaskId)) – The task identifier for the future.
*   **Return type:** asyncio.Future or `None`

### _async_ shutdown() → None

Shutdown the executor in an async context.

This will cancel the inner worker task and shutdown the underlying executor.

#### queue\_for\_executor(func: Callable\[\[...\], Any\], \*args: Any, \*\*kwargs: Any) → [TaskId](#nautilus_trader.common.executor.TaskId)

Enqueue the given func to be executed sequentially.

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Return type:** [TaskId](#nautilus_trader.common.executor.TaskId)

#### run\_in\_executor(func: Callable\[\[...\], Any\], \*args: Any, \*\*kwargs: Any) → [TaskId](#nautilus_trader.common.executor.TaskId)

Arrange for the given func to be called in the executor.

*   **Parameters:**
    *   **func** (_Callable_) – The function to be executed.
    *   **args** (_positional arguments_) – The positional arguments for the call to func.
    *   **kwargs** (_arbitrary keyword arguments_) – The keyword arguments for the call to func.
*   **Return type:** [TaskId](#nautilus_trader.common.executor.TaskId)

#### queued\_task\_ids() → list\[[TaskId](#nautilus_trader.common.executor.TaskId)\]

Return the queued task identifiers.

*   **Return type:** list\[[TaskId](#nautilus_trader.common.executor.TaskId)\]

#### active\_task\_ids() → list\[[TaskId](#nautilus_trader.common.executor.TaskId)\]

Return the active task identifiers.

*   **Return type:** list\[[TaskId](#nautilus_trader.common.executor.TaskId)\]

#### has\_queued\_tasks() → bool

Return a value indicating whether there are any queued tasks.

*   **Return type:** bool

#### has\_active\_tasks() → bool

Return a value indicating whether there are any active tasks.

*   **Return type:** bool

#### cancel\_task(task\_id: [TaskId](#nautilus_trader.common.executor.TaskId)) → None

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](#nautilus_trader.common.executor.TaskId)) – The active task identifier.

#### cancel\_all\_tasks() → None

Cancel all active and queued tasks.

## Generators

## Class: ClientOrderIdGenerator

Bases: [`IdentifierGenerator`](#nautilus_trader.common.generators.IdentifierGenerator)

ClientOrderIdGenerator(TraderId trader\_id, StrategyId strategy\_id, Clock clock, int initial\_count=0, bool use\_uuids=False, bool use\_hyphens=True)

Provides a generator for unique

```
`
```

ClientOrderId\`(s).

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the generator.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the generator.
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the generator.
    *   **initial\_count** (_int_) – The initial count for the generator.
    *   **use\_uuids** (_bool_ _,_ _default False_) – If UUID4’s should be used for client order ID values.
    *   **use\_hyphens** (_bool_ _,_ _default True_) – If hyphens should be used in generated client order ID values.
*   **Raises:** **ValueError** – If initial\_count is negative (< 0).

#### count

The count of IDs generated.

*   **Returns:** int

#### generate(self) → [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

Return a unique client order ID.

*   **Return type:** [ClientOrderId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientOrderId)

#### reset(self) → void

Reset the ID generator.

All stateful fields are reset to their initial value.

#### set\_count(self, int count) → void

Set the internal counter to the given count.

*   **Parameters:** **count** (_int_) – The count to set.

#### use\_hyphens

If hyphens should be used in generated client order ID values.

*   **Returns:** bool

#### use\_uuids

If UUID4’s should be used for client order ID values.

*   **Returns:** bool

## Class: IdentifierGenerator

Bases: `object`

IdentifierGenerator(TraderId trader\_id, Clock clock)

Provides a generator for unique ID strings.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The ID tag for the trader.
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The internal clock.

## Class: OrderListIdGenerator

Bases: [`IdentifierGenerator`](#nautilus_trader.common.generators.IdentifierGenerator)

OrderListIdGenerator(TraderId trader\_id, StrategyId strategy\_id, Clock clock, int initial\_count=0)

Provides a generator for unique

```
`
```

OrderListId\`(s).

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the generator.
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID for the generator.
    *   **clock** ([_Clock_](#nautilus_trader.common.component.Clock)) – The clock for the generator.
    *   **initial\_count** (_int_) – The initial count for the generator.
*   **Raises:** **ValueError** – If initial\_count is negative (< 0).

#### count

The count of IDs generated.

*   **Returns:** int

#### generate(self) → [OrderListId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)

Return a unique order list ID.

*   **Return type:** [OrderListId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.OrderListId)

#### reset(self) → void

Reset the ID generator.

All stateful fields are reset to their initial value.

#### set\_count(self, int count) → void

Set the internal counter to the given count.

*   **Parameters:** **count** (_int_) – The count to set.

## Class: PositionIdGenerator

Bases: [`IdentifierGenerator`](#nautilus_trader.common.generators.IdentifierGenerator)

PositionIdGenerator(TraderId trader\_id, Clock clock)

Provides a generator for unique PositionId(s).

*   **Parameters:** **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID tag for the generator.

#### generate(self, StrategyId strategy\_id, bool flipped=False) → [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)

Return a unique position ID.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the position.
    *   **flipped** (_bool_) – If the position is being flipped. If True, then the generated id will be appended with ‘F’.
*   **Return type:** [PositionId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId)

#### get\_count(self, StrategyId strategy\_id) → int

Return the internal position count for the given strategy ID.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the count.
*   **Return type:** int

#### reset(self) → void

Reset the ID generator.

All stateful fields are reset to their initial value.

#### set\_count(self, StrategyId strategy\_id, int count) → void

Set the internal position count for the given strategy ID.

*   **Parameters:**
    *   **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID associated with the count.
    *   **count** (_int_) – The count to set.
*   **Raises:** **ValueError** – If count is negative (< 0).

## Class: InstrumentProvider

Bases: `object`

The base class for all instrument providers.

*   **Parameters:** **config** ([_InstrumentProviderConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.InstrumentProviderConfig) _,_ _optional_) – The instrument provider config.

#### WARNING

This class should not be used directly, but through a concrete subclass.

### _property_ count _: int_

Return the count of instruments held by the provider.

*   **Return type:** int

### _async_ load\_all\_async(filters: dict | None = None) → None

Load the latest instruments into the provider asynchronously, optionally applying the given filters.

### _async_ load\_ids\_async(instrument\_ids: list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\], filters: dict | None = None) → None

Load the instruments for the given IDs into the provider, optionally applying the given filters.

*   **Parameters:**
    *   **instrument\_ids** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_) – The instrument IDs to load.
    *   **filters** (_frozendict_ \*\[\*_str_ _,_ _Any_ _\] or_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The venue specific instrument loading filters to apply.
*   **Raises:** **ValueError** – If any instrument\_id.venue is not equal to self.venue.

### _async_ load\_async(instrument\_id: [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), filters: dict | None = None) → None

Load the instrument for the given ID into the provider asynchronously, optionally applying the given filters.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to load.
    *   **filters** (_frozendict_ \*\[\*_str_ _,_ _Any_ _\] or_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The venue specific instrument loading filters to apply.
*   **Raises:** **ValueError** – If instrument\_id.venue is not equal to self.venue.

### _async_ initialize(reload: bool = False) → None

Initialize the instrument provider.

*   **Parameters:** **reload** (_bool_ _,_ _default False_) – If True, then will always reload instruments. If False, then will immediately return if already loaded.

#### load\_all(filters: dict | None = None) → None

Load the latest instruments into the provider, optionally applying the given filters.

*   **Parameters:** **filters** (_frozendict_ \*\[\*_str_ _,_ _Any_ _\] or_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The venue specific instrument loading filters to apply.

#### load\_ids(instrument\_ids: list\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)\], filters: dict | None = None) → None

Load the instruments for the given IDs into the provider, optionally applying the given filters.

*   **Parameters:**
    *   **instrument\_ids** (_list_ _\[_[_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId) _\]_) – The instrument IDs to load.
    *   **filters** (_frozendict_ \*\[\*_str_ _,_ _Any_ _\] or_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The venue specific instrument loading filters to apply.

#### load(instrument\_id: [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), filters: dict | None = None) → None

Load the instrument for the given ID into the provider, optionally applying the given filters.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID to load.
    *   **filters** (_frozendict_ \*\[\*_str_ _,_ _Any_ _\] or_ _dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – The venue specific instrument loading filters to apply.

#### add\_currency(currency: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency)) → None

Add the given currency to the provider.

*   **Parameters:** **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency to add.

#### add(instrument: [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument)) → None

Add the given instrument to the provider.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument to add.

#### add\_bulk(instruments: list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument)\]) → None

Add the given instruments bulk to the provider.

*   **Parameters:** **instruments** (_list_ _\[_[_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument) _\]_) – The instruments to add.

#### list\_all() → list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument)\]

Return all loaded instruments.

*   **Return type:** list\[[Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)\]

#### get\_all() → dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument)\]

Return all loaded instruments as a map keyed by instrument ID.

If no instruments loaded, will return an empty dict.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)\]

#### currencies() → dict\[str, [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency)\]

Return all currencies held by the instrument provider.

*   **Return type:** dict\[str, [Currency](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)\]

#### currency(code: str) → [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency) | None

Return the currency with the given code (if found).

*   **Parameters:** **code** (_str_) – The currency code.
*   **Return type:** Currency or `None`
*   **Raises:** **ValueError** – If code is not a valid string.

#### find(instrument\_id: [InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) → [Instrument](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.base.Instrument) | None

Return the instrument for the given instrument ID (if found).

*   **Parameters:** **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The ID for the instrument
*   **Return type:** Instrument or `None`

---

