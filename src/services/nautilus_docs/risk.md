

# Risk

The risk subpackage groups all risk specific components and tooling.

Included is a PositionSizer component which can be used by trading strategies to help with risk management through position sizing.

## Class: RiskEngine

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

RiskEngine(PortfolioFacade portfolio, MessageBus msgbus, Cache cache, Clock clock, config: RiskEngineConfig | None = None) -> None

Provides a high-performance risk engine.

The RiskEngine is responsible for global strategy and portfolio risk within the platform. This includes both pre-trade risk checks and post-trade risk monitoring.

Possible trading states: : - `ACTIVE` (trading is enabled).

*   `REDUCING` (only new orders or updates which reduce an open position are allowed).
*   `HALTED` (all trading commands except cancels are denied).

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The portfolio for the engine.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the engine.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the engine.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the engine.
    *   **config** ([_RiskEngineConfig_](/docs/latest/api_reference/config#nautilus_trader.risk.config.RiskEngineConfig) _,_ _optional_) – The configuration for the instance.
*   **Raises:** **TypeError** – If config is not of type RiskEngineConfig.

#### command\_count

The total count of commands received by the engine.

*   **Returns:** int

#### debug

If debug mode is active (will provide extra debug logging).

*   **Returns:** bool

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

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the components class.

*   **Return type:** str

#### id

The components ID.

*   **Returns:** ComponentId

#### is\_bypassed

If the risk engine is completely bypassed.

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

#### max\_notional\_per\_order(self, InstrumentId instrument\_id)

Return the current maximum notional per order for the given instrument ID.

*   **Return type:** Decimal or `None`

#### max\_notionals\_per\_order(self) → dict

Return the current maximum notionals per order settings.

*   **Return type:** dict\[[InstrumentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId), Decimal\]

#### max\_order\_modify\_rate(self) → tuple

Return the current maximum order modify rate limit setting.

*   **Returns:** The limit per timedelta interval.
*   **Return type:** (int, timedelta)

#### max\_order\_submit\_rate(self) → tuple

Return the current maximum order submit rate limit setting.

*   **Returns:** The limit per timedelta interval.
*   **Return type:** (int, timedelta)

#### process(self, Event event) → void

Process the given event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event to process.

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

#### set\_max\_notional\_per\_order(self, InstrumentId instrument\_id, new\_value) → void

Set the maximum notional value per order for the given instrument ID.

Passing a new\_value of `None` will disable the pre-trade risk max notional check.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument ID for the max notional.
    *   **new\_value** (_integer_ _,_ _float_ _,_ _string_ _or_ _Decimal_) – The max notional value to set.
*   **Raises:**
    *   **decimal.InvalidOperation** – If new\_value not a valid input for decimal.Decimal.
    *   **ValueError** – If new\_value is not `None` and not positive.

#### set\_trading\_state(self, TradingState state) → void

Set the trading state for the engine.

*   **Parameters:** **state** (_TradingState_) – The state to set.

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

#### trading\_state

The current trading state for the engine.

*   **Returns:** TradingState

#### type

The components type.

*   **Returns:** type

## Class: FixedRiskSizer

Bases: [`PositionSizer`](#nautilus_trader.risk.sizing.PositionSizer)

FixedRiskSizer(Instrument instrument)

Provides position sizing calculations based on a given risk.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for position sizing.

#### calculate(self, Price entry, Price stop\_loss, Money equity, risk: Decimal, commission\_rate: Decimal = Decimal(0), exchange\_rate: Decimal = Decimal(1), hard\_limit: Decimal | None = None, unit\_batch\_size: Decimal = Decimal(1), int units=1) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Calculate the position size quantity.

*   **Parameters:**
    *   **entry** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The entry price.
    *   **stop\_loss** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price)) – The stop loss price.
    *   **equity** ([_Money_](/docs/latest/api_reference/model/#nautilus_trader.model.Money)) – The account equity.
    *   **risk** (_Decimal_) – The risk percentage.
    *   **exchange\_rate** (_Decimal_) – The exchange rate for the instrument quote currency vs account currency.
    *   **commission\_rate** (_Decimal_) – The commission rate (>= 0).
    *   **hard\_limit** (_Decimal_ _,_ _optional_) – The hard limit for the total quantity (>= 0).
    *   **unit\_batch\_size** (_Decimal_) – The unit batch size (> 0).
    *   **units** (_int_) – The number of units to batch the position into (> 0).
*   **Raises:**
    *   **ValueError** – If risk\_bp is not positive (> 0).
    *   **ValueError** – If xrate is not positive (> 0).
    *   **ValueError** – If commission\_rate is negative (< 0).
    *   **ValueError** – If hard\_limit is not `None` and is not positive (> 0).
    *   **ValueError** – If unit\_batch\_size is not positive (> 0).
    *   **ValueError** – If units is not positive (> 0).
*   **Return type:** [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

#### instrument

The instrument for position sizing.

*   **Returns:** Instrument

#### update\_instrument(self, Instrument instrument) → void

Update the internal instrument with the given instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the update.
*   **Raises:** **ValueError** – If instrument does not equal the currently held instrument.

## Class: PositionSizer

Bases: `object`

PositionSizer(Instrument instrument)

The base class for all position sizers.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for position sizing.

#### WARNING

This class should not be used directly, but through a concrete subclass.

#### calculate(self, Price entry, Price stop\_loss, Money equity, risk: Decimal, commission\_rate: Decimal = Decimal(0), exchange\_rate: Decimal = Decimal(1), hard\_limit: Decimal | None = None, unit\_batch\_size: Decimal = Decimal(1), int units=1) → [Quantity](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity)

Abstract method (implement in subclass).

#### instrument

The instrument for position sizing.

*   **Returns:** Instrument

#### update\_instrument(self, Instrument instrument) → void

Update the internal instrument with the given instrument.

*   **Parameters:** **instrument** ([_Instrument_](/docs/latest/api_reference/model/instruments#nautilus_trader.model.instruments.Instrument)) – The instrument for the update.
*   **Raises:** **ValueError** – If instrument does not equal the currently held instrument.

---

