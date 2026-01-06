

# Trading

The trading subpackage groups all trading domain specific components and tooling.

This is a top-level package where the majority of users will interface with the framework. Custom trading strategies can be implemented by inheriting from the Strategy base class.

## Class: Controller

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

The base class for all trader controllers.

*   **Parameters:**
    *   **trader** ([_Trader_](#nautilus_trader.trading.Trader)) – The reference to the trader instance to control.
    *   **config** ([_ActorConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ActorConfig) _,_ _optional_) – The configuration for the controller
*   **Raises:** **TypeError** – If config is not of type ActorConfig.

#### create\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor), start: bool = True) → None

Add the given actor to the controlled trader.

*   **Parameters:**
    *   **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to add.
    *   **start** (_bool_ _,_ _default True_) – If the actor should be started immediately.
*   **Raises:**
    *   **ValueError** – If actor.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If actor is already registered with the trader.

#### create\_actor\_from\_config(actor\_config: [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig), start: bool = True) → None

Create the actor corresponding to actor\_config.

*   **Parameters:**
    *   **actor\_config** ([_ImportableActorConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)) – The actor config of the actor to add.
    *   **start** (_bool_ _,_ _default True_) – If the actor should be started immediately.
*   **Raises:**
    *   **ValueError** – If actor.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If actor is already registered with the trader.

#### create\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy), start: bool = True) → None

Add the given strategy to the controlled trader.

*   **Parameters:**
    *   **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The strategy to add.
    *   **start** (_bool_ _,_ _default True_) – If the strategy should be started immediately.
*   **Raises:**
    *   **ValueError** – If strategy.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If strategy is already registered with the trader.

#### create\_strategy\_from\_config(strategy\_config: [ImportableStrategyConfig](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig), start: bool = True) → None

Create the strategy corresponding to strategy\_config.

*   **Parameters:**
    *   **strategy\_config** ([_ImportableStrategyConfig_](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig)) – The strategy config of the strategy to add.
    *   **start** (_bool_ _,_ _default True_) – If the strategy should be started immediately.
*   **Raises:**
    *   **ValueError** – If strategy.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If strategy is already registered with the trader.

#### execute(command: [Command](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)) → None

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the actor.

#### WARNING

System method (not intended to be called by user code).

#### remove\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Remove the given actor.

Will stop the actor first if state is `RUNNING`.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to remove.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### remove\_actor\_from\_id(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Remove the actor corresponding to actor\_id.

Will stop the actor first if state is `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor to remove.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### remove\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Remove the given strategy.

Will stop the strategy first if state is `RUNNING`.

*   **Parameters:** **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The strategy to remove.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### remove\_strategy\_from\_id(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Remove the strategy corresponding to strategy\_id.

Will stop the strategy first if state is `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy to remove.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### start\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Start the given actor.

Will log a warning if the actor is already `RUNNING`.

*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### start\_actor\_from\_id(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Start the actor corresponding to actor\_id.

Will log a warning if the actor is already `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor to start.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### start\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Start the given strategy.

Will log a warning if the strategy is already `RUNNING`.

*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### start\_strategy\_from\_id(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Start the strategy corresponding to strategy\_id.

Will log a warning if the strategy is already `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy to start.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### stop\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Stop the given actor.

Will log a warning if the actor is not `RUNNING`.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to stop.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### stop\_actor\_from\_id(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Stop the actor corresponding to actor\_id.

Will log a warning if the actor is not `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor to stop.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### stop\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Stop the given strategy.

Will log a warning if the strategy is not `RUNNING`.

*   **Parameters:** **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The strategy to stop.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### stop\_strategy\_from\_id(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Stop the strategy corresponding to strategy\_id.

Will log a warning if the strategy is not `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy to stop.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

## Class: Strategy

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

Strategy(config: StrategyConfig | None = None)

The base class for all trading strategies.

This class allows traders to implement their own customized trading strategies. A trading strategy can configure its own order management system type, which determines how positions are handled by the ExecutionEngine.

Strategy OMS (Order Management System) types: : - `UNSPECIFIED`: No specific type has been configured, will therefore default to the native OMS type for each venue.

*   `HEDGING`: A position ID will be assigned for each new position which is opened per instrument.
*   `NETTING`: There will only be a single position for the strategy per instrument. The position ID naming convention is {instrument\_id}-{strategy\_id}.

*   **Parameters:** **config** ([_StrategyConfig_](/docs/latest/api_reference/config#nautilus_trader.trading.config.StrategyConfig) _,_ _optional_) – The trading strategy configuration.
*   **Raises:** **TypeError** – If config is not of type StrategyConfig.

#### WARNING

*   This class should not be used directly, but through a concrete subclass.
*   Do not call components such as clock and logger in the \_\_init\_\_ prior to registration.

#### cancel\_all\_orders(self, InstrumentId instrument\_id, OrderSide order\_side=OrderSide.NO\_ORDER\_SIDE, ClientId client\_id=None, dict params=None) → void

Cancel all orders for this strategy for the given instrument ID.

A CancelAllOrders command will be created and then sent to **both** the OrderEmulator and the ExecutionEngine.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the orders to cancel.
    *   **order\_side** (OrderSide, default `NO_ORDER_SIDE` (both sides)) – The side of the orders to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### cancel\_gtd\_expiry(self, Order order) → void

Cancel the managed GTD expiry for the given order.

If there is no current GTD expiry timer, then an error will be logged.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to cancel the GTD expiry for.

#### cancel\_order(self, Order order, ClientId client\_id=None, dict params=None) → void

Cancel the given order with optional routing instructions.

A CancelOrder command will be created and then sent to **either** the OrderEmulator or the ExecutionEngine (depending on whether the order is emulated).

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### cancel\_orders(self, list orders, ClientId client\_id=None, dict params=None) → void

Batch cancel the given list of orders with optional routing instructions.

For each order in the list, a CancelOrder command will be created and added to a BatchCancelOrders command. This command is then sent to the ExecutionEngine.

Logs an error if the orders list contains local/emulated orders.

*   **Parameters:**
    *   **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If orders is empty.
    *   **TypeError** – If orders contains a type other than Order.

#### change\_id(self, StrategyId strategy\_id) → void

Change the strategies identifier to the given strategy\_id.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The new strategy ID to change to.

#### change\_order\_id\_tag(self, str order\_id\_tag) → void

Change the order identifier tag to the given order\_id\_tag.

*   **Parameters:** **order\_id\_tag** (_str_) – The new order ID tag to change to.

#### close\_all\_positions(self, InstrumentId instrument\_id, PositionSide position\_side=PositionSide.NO\_POSITION\_SIDE, ClientId client\_id=None, list tags=None, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=True, bool quote\_quantity=False, dict params=None) → void

Close all positions for the given instrument ID for this strategy.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the positions to close.
    *   **position\_side** (PositionSide, default `NO_POSITION_SIDE` (both sides)) – The side of the positions to close.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The tags for the market orders closing the positions.
    *   **time\_in\_force** (TimeInForce, default `GTC`) – The time in force for the market orders closing the positions.
    *   **reduce\_only** (_bool_ _,_ _default True_) – If the market orders to close positions should carry the ‘reduce-only’ execution instruction. Optional, as not all venues support this feature.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### close\_position(self, Position position, ClientId client\_id=None, list tags=None, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=True, bool quote\_quantity=False, dict params=None) → void

Close the given position.

A closing MarketOrder for the position will be created, and then sent to the ExecutionEngine via a SubmitOrder command.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to close.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The tags for the market order closing the position.
    *   **time\_in\_force** (TimeInForce, default `GTC`) – The time in force for the market order closing the position.
    *   **reduce\_only** (_bool_ _,_ _default True_) – If the market order to close the position should carry the ‘reduce-only’ execution instruction. Optional, as not all venues support this feature.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity should be interpreted as quoted (e.g. in USDT for ETH-USDT).
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### external\_order\_claims

The external order claims instrument IDs for the strategy.

*   **Returns:** list\[InstrumentId\]

#### handle\_event(self, Event event) → void

Handle the given event.

If state is `RUNNING` then passes to on\_event.

*   **Parameters:** **event** ([_Event_](/docs/latest/api_reference/core#nautilus_trader.core.Event)) – The event received.

#### WARNING

System method (not intended to be called by user code).

#### manage\_contingent\_orders

If contingent orders should be managed automatically by the strategy.

*   **Returns:** bool

#### manage\_gtd\_expiry

If all order GTD time in force expirations should be managed automatically by the strategy.

*   **Returns:** bool

#### modify\_order(self, Order order, Quantity quantity=None, Price price=None, Price trigger\_price=None, ClientId client\_id=None, dict params=None) → void

Modify the given order with optional parameters and routing instructions.

An ModifyOrder command will be created and then sent to **either** the OrderEmulator or the RiskEngine (depending on whether the order is emulated).

At least one value must differ from the original order for the command to be valid.

Will use an Order Cancel/Replace Request (a.k.a Order Modification) for FIX protocols, otherwise if order update is not available for the API, then will cancel and replace with a new order using the original ClientOrderId.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The updated quantity for the given order.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated price for the given order (if applicable).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated trigger price for the given order (if applicable).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If price is not `None` and order does not have a price.
    *   **ValueError** – If trigger is not `None` and order does not have a trigger\_price.

#### WARNING

If the order is already closed or at PENDING\_CANCEL status then the command will not be generated, and a warning will be logged.

#### oms\_type

The order management system for the strategy.

*   **Returns:** OmsType

#### on\_order\_accepted(self, OrderAccepted event) → void

Actions to be performed when running and receives an order accepted event.

*   **Parameters:** **event** ([_OrderAccepted_](/docs/latest/api_reference/model/events#nautilus_trader.model.events.OrderAccepted)) – The event received.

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

Actions to be performed when running and receives an order emulated event.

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

#### on\_reset(self) → void

#### on\_resume(self) → void

#### on\_start(self) → void

#### on\_stop(self) → void

#### order\_factory

The order factory for the strategy.

*   **Returns:** OrderFactory

#### order\_id\_tag

The order ID tag for the strategy.

*   **Returns:** str

#### query\_account(self, AccountId account\_id, ClientId client\_id=None, dict params=None) → void

Query the account with optional routing instructions.

A QueryAccount command will be created and then sent to the ExecutionEngine.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account to query.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### query\_order(self, Order order, ClientId client\_id=None, dict params=None) → void

Query the given order with optional routing instructions.

A QueryOrder command will be created and then sent to the ExecutionEngine.

Logs an error if no VenueOrderId has been assigned to the order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to query.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### register(self, TraderId trader\_id, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register the strategy with a trader.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the strategy.
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the strategy.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the strategy.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the strategy.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the strategy.

#### WARNING

System method (not intended to be called by user code).

#### submit\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None, dict params=None) → void

Submit the given order with optional position ID, execution algorithm and routing instructions.

A SubmitOrder command will be created and sent to **either** an ExecAlgorithm, the OrderEmulator or the RiskEngine (depending whether the order is emulated and/or has an exec\_algorithm\_id specified).

If the client order ID is duplicate, then the order will be denied.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to submit.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to submit the order against. If a position does not yet exist, then any position opened will have this identifier assigned.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific execution client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:** **ValueError** – If order.status is not `INITIALIZED`.

#### WARNING

If a position\_id is passed and a position does not yet exist, then any position opened by the order will have this position ID assigned. This may not be what you intended.

#### submit\_order\_list(self, OrderList order\_list, PositionId position\_id=None, ClientId client\_id=None, dict params=None) → void

Submit the given order list with optional position ID, execution algorithm and routing instructions.

A SubmitOrderList command will be created and sent to **either** the OrderEmulator, or the RiskEngine (depending whether an order is emulated).

If the order list ID is duplicate, or any client order ID is duplicate, then all orders will be denied.

*   **Parameters:**
    *   **order\_list** ([_OrderList_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)) – The order list to submit.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to submit the order against. If a position does not yet exist, then any position opened will have this identifier assigned.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific execution client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:** **ValueError** – If any order.status is not `INITIALIZED`.

#### WARNING

If a position\_id is passed and a position does not yet exist, then any position opened by an order will have this position ID assigned. This may not be what you intended.

#### to\_importable\_config(self) → [ImportableStrategyConfig](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig)

Returns an importable configuration for this strategy.

*   **Return type:** [ImportableStrategyConfig](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig)

#### use\_hyphens\_in\_client\_order\_ids

If hyphens should be used in generated client order ID values.

*   **Returns:** bool

#### use\_uuid\_client\_order\_ids

If UUID4’s should be used for client order ID values.

*   **Returns:** bool

## Class: Trader

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

Provides a trader for managing a fleet of actors, execution algorithms and trading strategies.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The ID for the trader.
    *   **instance\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The instance ID for the trader.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the trader.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the trader.
    *   **portfolio** ([_Portfolio_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.Portfolio)) – The portfolio for the trader.
    *   **data\_engine** ([_DataEngine_](/docs/latest/api_reference/data#nautilus_trader.data.engine.DataEngine)) – The data engine for the trader.
    *   **risk\_engine** ([_RiskEngine_](/docs/latest/api_reference/risk#nautilus_trader.risk.engine.RiskEngine)) – The risk engine for the trader.
    *   **exec\_engine** ([_ExecutionEngine_](/docs/latest/api_reference/execution#nautilus_trader.execution.engine.ExecutionEngine)) – The execution engine for the trader.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the trader.
    *   **environment** (Environment { `BACKTEST`, `SANDBOX`, `LIVE` }) – The environment context.
    *   **has\_controller** (_bool_ _,_ _default False_) – If the trader has a controller.
    *   **loop** (_asyncio.AbstractEventLoop_ _,_ _optional_) – The event loop for the trader.
*   **Raises:**
    *   **ValueError** – If portfolio is not equal to the exec\_engine portfolio.
    *   **ValueError** – If strategies is `None`.
    *   **ValueError** – If strategies is empty.
    *   **TypeError** – If strategies contains a type other than Strategy.

#### actor\_ids() → list\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)\]

Return the actor IDs loaded in the trader.

*   **Return type:** list\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)\]

#### actor\_states() → dict\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId), str\]

Return the traders actor states.

*   **Return type:** dict\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId), str\]

#### actors() → list\[[Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)\]

Return the actors loaded in the trader.

*   **Return type:** list\[[Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)\]

#### add\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Add the given custom component to the trader.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to add and register.
*   **Raises:**
    *   **ValueError** – If actor.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If actor.id already exists in the trader.

#### add\_actors(actors: list\[[Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)\]) → None

Add the given actors to the trader.

*   **Parameters:** **actors** (_list_ \*\[\*_TradingStrategies_ _\]_) – The actors to add and register.
*   **Raises:** **ValueError** – If actors is `None` or empty.

#### add\_exec\_algorithm(exec\_algorithm: Any) → None

Add the given execution algorithm to the trader.

*   **Parameters:** **exec\_algorithm** ([_ExecAlgorithm_](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm)) – The execution algorithm to add and register.
*   **Raises:**
    *   **KeyError** – If exec\_algorithm.id already exists in the trader.
    *   **ValueError** – If exec\_algorithm.state is `RUNNING` or `DISPOSED`.

#### add\_exec\_algorithms(exec\_algorithms: list\[Any\]) → None

Add the given execution algorithms to the trader.

*   **Parameters:** **exec\_algorithms** (_list_ _\[_[_ExecAlgorithm_](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm) _\]_) – The execution algorithms to add and register.
*   **Raises:** **ValueError** – If exec\_algorithms is `None` or empty.

#### add\_strategies(strategies: list\[[Strategy](#nautilus_trader.trading.strategy.Strategy)\]) → None

Add the given trading strategies to the trader.

*   **Parameters:** **strategies** (_list_ \*\[\*_TradingStrategies_ _\]_) – The trading strategies to add and register.
*   **Raises:** **ValueError** – If strategies is `None` or empty.

#### add\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Add the given trading strategy to the trader.

*   **Parameters:** **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The trading strategy to add and register.
*   **Raises:**
    *   **ValueError** – If strategy.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If strategy.id already exists in the trader.

#### check\_residuals() → None

Check for residual open state such as open orders or open positions.

#### clear\_actors() → None

Dispose and clear all actors held by the trader.

*   **Raises:** **ValueError** – If state is `RUNNING`.

#### clear\_exec\_algorithms() → None

Dispose and clear all execution algorithms held by the trader.

*   **Raises:** **ValueError** – If state is `RUNNING`.

#### clear\_strategies() → None

Dispose and clear all strategies held by the trader.

*   **Raises:** **ValueError** – If state is `RUNNING`.

#### exec\_algorithm\_ids() → list\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)\]

Return the execution algorithm IDs loaded in the trader.

*   **Return type:** list\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)\]

#### exec\_algorithm\_states() → dict\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId), str\]

Return the traders execution algorithm states.

*   **Return type:** dict\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId), str\]

#### exec\_algorithms() → list\[Any\]

Return the execution algorithms loaded in the trader.

*   **Return type:** list\[ExecAlgorithms\]

#### generate\_account\_report(venue: [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) → DataFrame

Generate an account report.

*   **Return type:** pd.DataFrame

#### generate\_fills\_report() → DataFrame

Generate a fills report.

*   **Return type:** pd.DataFrame

#### generate\_order\_fills\_report() → DataFrame

Generate an order fills report.

*   **Return type:** pd.DataFrame

#### generate\_orders\_report() → DataFrame

Generate an orders report.

*   **Return type:** pd.DataFrame

#### generate\_positions\_report() → DataFrame

Generate a positions report.

*   **Return type:** pd.DataFrame

### _property_ instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.uuid.UUID4)_

Return the traders instance ID.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

#### load() → None

Load all actor and strategy states from the cache.

#### remove\_actor(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Remove the actor with the given actor\_id.

Will stop the actor first if state is `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The actor ID to remove.
*   **Raises:** **ValueError** – If an actor with the given actor\_id is not found.

#### remove\_strategy(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Remove the strategy with the given strategy\_id.

Will stop the strategy first if state is `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to remove.
*   **Raises:** **ValueError** – If a strategy with the given strategy\_id is not found.

#### save() → None

Save all actor and strategy states to the cache.

#### start\_actor(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Start the actor with the given actor\_id.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The component ID to start.
*   **Raises:** **ValueError** – If an actor with the given actor\_id is not found.

#### start\_strategy(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Start the strategy with the given strategy\_id.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to start.
*   **Raises:** **ValueError** – If a strategy with the given strategy\_id is not found.

#### stop\_actor(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Stop the actor with the given actor\_id.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The actor ID to stop.
*   **Raises:** **ValueError** – If an actor with the given actor\_id is not found.

#### stop\_strategy(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Stop the strategy with the given strategy\_id.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to stop.
*   **Raises:** **ValueError** – If a strategy with the given strategy\_id is not found.

#### strategies() → list\[[Strategy](#nautilus_trader.trading.strategy.Strategy)\]

Return the strategies loaded in the trader.

*   **Return type:** list\[[Strategy](#nautilus_trader.trading.Strategy)\]

#### strategy\_ids() → list\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)\]

Return the strategy IDs loaded in the trader.

*   **Return type:** list\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)\]

#### strategy\_states() → dict\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId), str\]

Return the traders strategy states.

*   **Return type:** dict\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId), str\]

#### subscribe(topic: str, handler: Callable\[\[Any\], None\]) → None

Subscribe to the given message topic with the given callback handler.

*   **Parameters:**
    *   **topic** (_str_) – The topic for the subscription. May include wildcard glob patterns.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.

#### unsubscribe(topic: str, handler: Callable\[\[Any\], None\]) → None

Unsubscribe the given handler from the given message topic.

*   **Parameters:**
    *   **topic** (_str_ _,_ _optional_) – The topic to unsubscribe from. May include wildcard glob patterns.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.

## Class: Controller

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

The base class for all trader controllers.

*   **Parameters:**
    *   **trader** ([_Trader_](#nautilus_trader.trading.Trader)) – The reference to the trader instance to control.
    *   **config** ([_ActorConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ActorConfig) _,_ _optional_) – The configuration for the controller
*   **Raises:** **TypeError** – If config is not of type ActorConfig.

#### register\_base(self, PortfolioFacade portfolio, MessageBus msgbus, CacheFacade cache, Clock clock) → void

Register with a trader.

*   **Parameters:**
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the actor.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the actor.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the actor.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the actor.

#### WARNING

System method (not intended to be called by user code).

#### execute(command: [Command](/docs/latest/api_reference/core#nautilus_trader.core.message.Command)) → None

#### create\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor), start: bool = True) → None

Add the given actor to the controlled trader.

*   **Parameters:**
    *   **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to add.
    *   **start** (_bool_ _,_ _default True_) – If the actor should be started immediately.
*   **Raises:**
    *   **ValueError** – If actor.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If actor is already registered with the trader.

#### create\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy), start: bool = True) → None

Add the given strategy to the controlled trader.

*   **Parameters:**
    *   **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The strategy to add.
    *   **start** (_bool_ _,_ _default True_) – If the strategy should be started immediately.
*   **Raises:**
    *   **ValueError** – If strategy.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If strategy is already registered with the trader.

#### start\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Start the given actor.

Will log a warning if the actor is already `RUNNING`.

*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### start\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Start the given strategy.

Will log a warning if the strategy is already `RUNNING`.

*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### stop\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Stop the given actor.

Will log a warning if the actor is not `RUNNING`.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to stop.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### stop\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Stop the given strategy.

Will log a warning if the strategy is not `RUNNING`.

*   **Parameters:** **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The strategy to stop.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### remove\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Remove the given actor.

Will stop the actor first if state is `RUNNING`.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to remove.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### remove\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Remove the given strategy.

Will stop the strategy first if state is `RUNNING`.

*   **Parameters:** **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The strategy to remove.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### create\_actor\_from\_config(actor\_config: [ImportableActorConfig](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig), start: bool = True) → None

Create the actor corresponding to actor\_config.

*   **Parameters:**
    *   **actor\_config** ([_ImportableActorConfig_](/docs/latest/api_reference/config#nautilus_trader.common.config.ImportableActorConfig)) – The actor config of the actor to add.
    *   **start** (_bool_ _,_ _default True_) – If the actor should be started immediately.
*   **Raises:**
    *   **ValueError** – If actor.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If actor is already registered with the trader.

#### create\_strategy\_from\_config(strategy\_config: [ImportableStrategyConfig](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig), start: bool = True) → None

Create the strategy corresponding to strategy\_config.

*   **Parameters:**
    *   **strategy\_config** ([_ImportableStrategyConfig_](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig)) – The strategy config of the strategy to add.
    *   **start** (_bool_ _,_ _default True_) – If the strategy should be started immediately.
*   **Raises:**
    *   **ValueError** – If strategy.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If strategy is already registered with the trader.

#### start\_actor\_from\_id(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Start the actor corresponding to actor\_id.

Will log a warning if the actor is already `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor to start.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### start\_strategy\_from\_id(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Start the strategy corresponding to strategy\_id.

Will log a warning if the strategy is already `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy to start.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### stop\_actor\_from\_id(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Stop the actor corresponding to actor\_id.

Will log a warning if the actor is not `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor to stop.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### stop\_strategy\_from\_id(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Stop the strategy corresponding to strategy\_id.

Will log a warning if the strategy is not `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy to stop.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

#### remove\_actor\_from\_id(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Remove the actor corresponding to actor\_id.

Will stop the actor first if state is `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The ID of the actor to remove.
*   **Raises:** **ValueError** – If actor is not already registered with the trader.

#### remove\_strategy\_from\_id(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Remove the strategy corresponding to strategy\_id.

Will stop the strategy first if state is `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The ID of the strategy to remove.
*   **Raises:** **ValueError** – If strategy is not already registered with the trader.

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

*   **Return type:** list\[[TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)\]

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

## Class: NewsImpact

Bases: `Enum`

#### NONE _\= 1_

#### LOW _\= 2_

#### MEDIUM _\= 3_

#### HIGH _\= 4_

## Class: NewsEvent

Bases: [`Data`](/docs/latest/api_reference/core#nautilus_trader.core.Data)

Represents an economic news event.

*   **Parameters:**
    *   **impact** ([_NewsImpact_](#nautilus_trader.trading.filters.NewsImpact)) – The expected impact for the economic news event.
    *   **name** (_str_) – The name of the economic news event.
    *   **currency** ([_Currency_](/docs/latest/api_reference/model/#nautilus_trader.model.Currency)) – The currency the economic news event is expected to affect.
    *   **ts\_event** (_int_) – UNIX timestamp (nanoseconds) when the news event occurred.
    *   **ts\_init** (_int_) – UNIX timestamp (nanoseconds) when the data object was initialized.

### _property_ impact _: [NewsImpact](#nautilus_trader.trading.filters.NewsImpact)_

### _property_ name _: str_

### _property_ currency _: [Currency](/docs/latest/api_reference/model/objects#nautilus_trader.model.objects.Currency)_

### _property_ ts\_event _: int_

int

UNIX timestamp (nanoseconds) when the data event occurred.

*   **Return type:** int
*   **Type:** Data.ts\_event

### _property_ ts\_init _: int_

int

UNIX timestamp (nanoseconds) when the instance was created.

*   **Return type:** int
*   **Type:** Data.ts\_init

### _classmethod_ fully\_qualified\_name(cls) → str

Return the fully qualified name for the Data class.

*   **Return type:** str

### _classmethod_ is\_signal(cls, str name='') → bool

Determine if the current class is a signal type, optionally checking for a specific signal name.

*   **Parameters:** **name** (_str_ _,_ _optional_) – The specific signal name to check. If name not provided or if an empty string is passed, the method checks whether the class name indicates a general signal type. If name is provided, the method checks if the class name corresponds to that specific signal.
*   **Returns:** True if the class name matches the signal type or the specific signal name, otherwise False.
*   **Return type:** bool

## Class: EconomicNewsEventFilter

Bases: `object`

Provides methods to help filter trading strategy rules based on economic news events.

*   **Parameters:**
    *   **currencies** (_list_ \*\[\*_str_ _\]_) – The list of three letter currency codes to filter.
    *   **impacts** (_list_ \*\[\*_str_ _\]_) – The list of impact levels to filter (‘LOW’, ‘MEDIUM’, ‘HIGH’).
    *   **news\_data** (_pd.DataFrame_) – The economic news data.

### _property_ unfiltered\_data\_start

Return the start of the raw data.

*   **Return type:** datetime

### _property_ unfiltered\_data\_end

Return the end of the raw data.

*   **Return type:** datetime

### _property_ currencies

Return the currencies the data is filtered on.

*   **Return type:** list\[str\]

### _property_ impacts

Return the news impacts the data is filtered on.

*   **Return type:** list\[str\]

#### next\_event(time\_now: datetime) → [NewsEvent](#nautilus_trader.trading.filters.NewsEvent) | None

Return the next news event matching the filter conditions. Will return None if no news events match the filter conditions.

*   **Parameters:** **time\_now** (_datetime_) – The current time.
*   **Returns:** The next news event in the filtered data if any.
*   **Return type:** NewsEvent or `None`
*   **Raises:**
    *   **ValueError** – The time\_now < self.unfiltered\_data\_start.
    *   **ValueError** – The time\_now > self.unfiltered\_data\_end.
    *   **ValueError** – If time\_now is not tz aware UTC.

#### prev\_event(time\_now: datetime) → [NewsEvent](#nautilus_trader.trading.filters.NewsEvent) | None

Return the previous news event matching the initial filter conditions. Will return None if no news events match the filter conditions.

*   **Parameters:** **time\_now** (_datetime_) – The current time.
*   **Returns:** The previous news event in the filtered data if any.
*   **Return type:** NewsEvent or `None`
*   **Raises:**
    *   **ValueError** – The time\_now < self.unfiltered\_data\_start.
    *   **ValueError** – The time\_now > self.unfiltered\_data\_end.
    *   **ValueError** – If time\_now is not tz aware UTC.

This module defines a trading strategy class which allows users to implement their own customized trading strategies

A user can inherit from Strategy and optionally override any of the “on” named event methods. The class is not entirely initialized in a stand-alone way, the intended usage is to pass strategies to a Trader so that they can be fully “wired” into the platform. Exceptions will be raised if a Strategy attempts to operate without a managing Trader instance.

## Class: Strategy

Bases: [`Actor`](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)

Strategy(config: StrategyConfig | None = None)

The base class for all trading strategies.

This class allows traders to implement their own customized trading strategies. A trading strategy can configure its own order management system type, which determines how positions are handled by the ExecutionEngine.

Strategy OMS (Order Management System) types: : - `UNSPECIFIED`: No specific type has been configured, will therefore default to the native OMS type for each venue.

*   `HEDGING`: A position ID will be assigned for each new position which is opened per instrument.
*   `NETTING`: There will only be a single position for the strategy per instrument. The position ID naming convention is {instrument\_id}-{strategy\_id}.

*   **Parameters:** **config** ([_StrategyConfig_](/docs/latest/api_reference/config#nautilus_trader.trading.config.StrategyConfig) _,_ _optional_) – The trading strategy configuration.
*   **Raises:** **TypeError** – If config is not of type StrategyConfig.

#### WARNING

*   This class should not be used directly, but through a concrete subclass.
*   Do not call components such as clock and logger in the \_\_init\_\_ prior to registration.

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

#### cancel\_all\_orders(self, InstrumentId instrument\_id, OrderSide order\_side=OrderSide.NO\_ORDER\_SIDE, ClientId client\_id=None, dict params=None) → void

Cancel all orders for this strategy for the given instrument ID.

A CancelAllOrders command will be created and then sent to **both** the OrderEmulator and the ExecutionEngine.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the orders to cancel.
    *   **order\_side** (OrderSide, default `NO_ORDER_SIDE` (both sides)) – The side of the orders to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### cancel\_all\_tasks(self) → void

Cancel all queued and active tasks.

#### cancel\_gtd\_expiry(self, Order order) → void

Cancel the managed GTD expiry for the given order.

If there is no current GTD expiry timer, then an error will be logged.

*   **Parameters:** **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to cancel the GTD expiry for.

#### cancel\_order(self, Order order, ClientId client\_id=None, dict params=None) → void

Cancel the given order with optional routing instructions.

A CancelOrder command will be created and then sent to **either** the OrderEmulator or the ExecutionEngine (depending on whether the order is emulated).

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### cancel\_orders(self, list orders, ClientId client\_id=None, dict params=None) → void

Batch cancel the given list of orders with optional routing instructions.

For each order in the list, a CancelOrder command will be created and added to a BatchCancelOrders command. This command is then sent to the ExecutionEngine.

Logs an error if the orders list contains local/emulated orders.

*   **Parameters:**
    *   **orders** (_list_ _\[_[_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order) _\]_) – The orders to cancel.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If orders is empty.
    *   **TypeError** – If orders contains a type other than Order.

#### cancel\_task(self, task\_id: [TaskId](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) → void

Cancel the task with the given task\_id (if queued or active).

If the task is not found then a warning is logged.

*   **Parameters:** **task\_id** ([_TaskId_](/docs/latest/api_reference/common#nautilus_trader.common.executor.TaskId)) – The task identifier.

#### change\_id(self, StrategyId strategy\_id) → void

Change the strategies identifier to the given strategy\_id.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The new strategy ID to change to.

#### change\_order\_id\_tag(self, str order\_id\_tag) → void

Change the order identifier tag to the given order\_id\_tag.

*   **Parameters:** **order\_id\_tag** (_str_) – The new order ID tag to change to.

#### clock

The actors clock.

*   **Returns:** Clock

#### close\_all\_positions(self, InstrumentId instrument\_id, PositionSide position\_side=PositionSide.NO\_POSITION\_SIDE, ClientId client\_id=None, list tags=None, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=True, bool quote\_quantity=False, dict params=None) → void

Close all positions for the given instrument ID for this strategy.

*   **Parameters:**
    *   **instrument\_id** ([_InstrumentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.InstrumentId)) – The instrument for the positions to close.
    *   **position\_side** (PositionSide, default `NO_POSITION_SIDE` (both sides)) – The side of the positions to close.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The tags for the market orders closing the positions.
    *   **time\_in\_force** (TimeInForce, default `GTC`) – The time in force for the market orders closing the positions.
    *   **reduce\_only** (_bool_ _,_ _default True_) – If the market orders to close positions should carry the ‘reduce-only’ execution instruction. Optional, as not all venues support this feature.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity is denominated in the quote currency.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### close\_position(self, Position position, ClientId client\_id=None, list tags=None, TimeInForce time\_in\_force=TimeInForce.GTC, bool reduce\_only=True, bool quote\_quantity=False, dict params=None) → void

Close the given position.

A closing MarketOrder for the position will be created, and then sent to the ExecutionEngine via a SubmitOrder command.

*   **Parameters:**
    *   **position** ([_Position_](/docs/latest/api_reference/model/#nautilus_trader.model.Position)) – The position to close.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **tags** (_list_ \*\[\*_str_ _\]_ _,_ _optional_) – The tags for the market order closing the position.
    *   **time\_in\_force** (TimeInForce, default `GTC`) – The time in force for the market order closing the position.
    *   **reduce\_only** (_bool_ _,_ _default True_) – If the market order to close the position should carry the ‘reduce-only’ execution instruction. Optional, as not all venues support this feature.
    *   **quote\_quantity** (_bool_ _,_ _default False_) – If the order quantity should be interpreted as quoted (e.g. in USDT for ETH-USDT).
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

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

#### external\_order\_claims

The external order claims instrument IDs for the strategy.

*   **Returns:** list\[InstrumentId\]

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

#### manage\_contingent\_orders

If contingent orders should be managed automatically by the strategy.

*   **Returns:** bool

#### manage\_gtd\_expiry

If all order GTD time in force expirations should be managed automatically by the strategy.

*   **Returns:** bool

#### modify\_order(self, Order order, Quantity quantity=None, Price price=None, Price trigger\_price=None, ClientId client\_id=None, dict params=None) → void

Modify the given order with optional parameters and routing instructions.

An ModifyOrder command will be created and then sent to **either** the OrderEmulator or the RiskEngine (depending on whether the order is emulated).

At least one value must differ from the original order for the command to be valid.

Will use an Order Cancel/Replace Request (a.k.a Order Modification) for FIX protocols, otherwise if order update is not available for the API, then will cancel and replace with a new order using the original ClientOrderId.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to update.
    *   **quantity** ([_Quantity_](/docs/latest/api_reference/model/#nautilus_trader.model.Quantity) _,_ _optional_) – The updated quantity for the given order.
    *   **price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated price for the given order (if applicable).
    *   **trigger\_price** ([_Price_](/docs/latest/api_reference/model/#nautilus_trader.model.Price) _,_ _optional_) – The updated trigger price for the given order (if applicable).
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:**
    *   **ValueError** – If price is not `None` and order does not have a price.
    *   **ValueError** – If trigger is not `None` and order does not have a trigger\_price.

#### WARNING

If the order is already closed or at PENDING\_CANCEL status then the command will not be generated, and a warning will be logged.

#### msgbus

The message bus for the actor (if registered).

*   **Returns:** MessageBus or `None`

#### oms\_type

The order management system for the strategy.

*   **Returns:** OmsType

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

Actions to be performed when running and receives an order emulated event.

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

#### on\_resume(self) → void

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

Actions to be performed when running and receives a trade tick.

*   **Parameters:** **tick** ([_TradeTick_](/docs/latest/api_reference/model/data#nautilus_trader.model.data.TradeTick)) – The tick received.

#### WARNING

System method (not intended to be called by user code).

#### order\_factory

The order factory for the strategy.

*   **Returns:** OrderFactory

#### order\_id\_tag

The order ID tag for the strategy.

*   **Returns:** str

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

#### query\_account(self, AccountId account\_id, ClientId client\_id=None, dict params=None) → void

Query the account with optional routing instructions.

A QueryAccount command will be created and then sent to the ExecutionEngine.

*   **Parameters:**
    *   **account\_id** ([_AccountId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.AccountId)) – The account to query.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

#### query\_order(self, Order order, ClientId client\_id=None, dict params=None) → void

Query the given order with optional routing instructions.

A QueryOrder command will be created and then sent to the ExecutionEngine.

Logs an error if no VenueOrderId has been assigned to the order.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to query.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.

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

Register the strategy with a trader.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The trader ID for the strategy.
    *   **portfolio** ([_PortfolioFacade_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.PortfolioFacade)) – The read-only portfolio for the strategy.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the strategy.
    *   **cache** ([_CacheFacade_](/docs/latest/api_reference/cache#nautilus_trader.cache.base.CacheFacade)) – The read-only cache for the strategy.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the strategy.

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

#### submit\_order(self, Order order, PositionId position\_id=None, ClientId client\_id=None, dict params=None) → void

Submit the given order with optional position ID, execution algorithm and routing instructions.

A SubmitOrder command will be created and sent to **either** an ExecAlgorithm, the OrderEmulator or the RiskEngine (depending whether the order is emulated and/or has an exec\_algorithm\_id specified).

If the client order ID is duplicate, then the order will be denied.

*   **Parameters:**
    *   **order** ([_Order_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.Order)) – The order to submit.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to submit the order against. If a position does not yet exist, then any position opened will have this identifier assigned.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific execution client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:** **ValueError** – If order.status is not `INITIALIZED`.

#### WARNING

If a position\_id is passed and a position does not yet exist, then any position opened by the order will have this position ID assigned. This may not be what you intended.

#### submit\_order\_list(self, OrderList order\_list, PositionId position\_id=None, ClientId client\_id=None, dict params=None) → void

Submit the given order list with optional position ID, execution algorithm and routing instructions.

A SubmitOrderList command will be created and sent to **either** the OrderEmulator, or the RiskEngine (depending whether an order is emulated).

If the order list ID is duplicate, or any client order ID is duplicate, then all orders will be denied.

*   **Parameters:**
    *   **order\_list** ([_OrderList_](/docs/latest/api_reference/model/orders#nautilus_trader.model.orders.OrderList)) – The order list to submit.
    *   **position\_id** ([_PositionId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.PositionId) _,_ _optional_) – The position ID to submit the order against. If a position does not yet exist, then any position opened will have this identifier assigned.
    *   **client\_id** ([_ClientId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ClientId) _,_ _optional_) – The specific execution client ID for the command. If `None` then will be inferred from the venue in the instrument ID.
    *   **params** (_dict_ \*\[\*_str_ _,_ _Any_ _\]_ _,_ _optional_) – Additional parameters potentially used by a specific client.
*   **Raises:** **ValueError** – If any order.status is not `INITIALIZED`.

#### WARNING

If a position\_id is passed and a position does not yet exist, then any position opened by an order will have this position ID assigned. This may not be what you intended.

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

#### to\_importable\_config(self) → [ImportableStrategyConfig](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig)

Returns an importable configuration for this strategy.

*   **Return type:** [ImportableStrategyConfig](/docs/latest/api_reference/config#nautilus_trader.trading.config.ImportableStrategyConfig)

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

#### use\_hyphens\_in\_client\_order\_ids

If hyphens should be used in generated client order ID values.

*   **Returns:** bool

#### use\_uuid\_client\_order\_ids

If UUID4’s should be used for client order ID values.

*   **Returns:** bool

The Trader class is intended to manage a fleet of trading strategies within a running instance of the platform.

A running instance could be either a test/backtest or live implementation - the Trader will operate in the same way.

## Class: Trader

Bases: [`Component`](/docs/latest/api_reference/common#nautilus_trader.common.component.Component)

Provides a trader for managing a fleet of actors, execution algorithms and trading strategies.

*   **Parameters:**
    *   **trader\_id** ([_TraderId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.TraderId)) – The ID for the trader.
    *   **instance\_id** ([_UUID4_](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)) – The instance ID for the trader.
    *   **msgbus** ([_MessageBus_](/docs/latest/api_reference/common#nautilus_trader.common.component.MessageBus)) – The message bus for the trader.
    *   **cache** ([_Cache_](/docs/latest/api_reference/cache#nautilus_trader.cache.Cache)) – The cache for the trader.
    *   **portfolio** ([_Portfolio_](/docs/latest/api_reference/portfolio#nautilus_trader.portfolio.Portfolio)) – The portfolio for the trader.
    *   **data\_engine** ([_DataEngine_](/docs/latest/api_reference/data#nautilus_trader.data.engine.DataEngine)) – The data engine for the trader.
    *   **risk\_engine** ([_RiskEngine_](/docs/latest/api_reference/risk#nautilus_trader.risk.engine.RiskEngine)) – The risk engine for the trader.
    *   **exec\_engine** ([_ExecutionEngine_](/docs/latest/api_reference/execution#nautilus_trader.execution.engine.ExecutionEngine)) – The execution engine for the trader.
    *   **clock** ([_Clock_](/docs/latest/api_reference/common#nautilus_trader.common.component.Clock)) – The clock for the trader.
    *   **environment** (Environment { `BACKTEST`, `SANDBOX`, `LIVE` }) – The environment context.
    *   **has\_controller** (_bool_ _,_ _default False_) – If the trader has a controller.
    *   **loop** (_asyncio.AbstractEventLoop_ _,_ _optional_) – The event loop for the trader.
*   **Raises:**
    *   **ValueError** – If portfolio is not equal to the exec\_engine portfolio.
    *   **ValueError** – If strategies is `None`.
    *   **ValueError** – If strategies is empty.
    *   **TypeError** – If strategies contains a type other than Strategy.

### _property_ instance\_id _: [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.uuid.UUID4)_

Return the traders instance ID.

*   **Return type:** [UUID4](/docs/latest/api_reference/core#nautilus_trader.core.UUID4)

#### actors() → list\[[Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)\]

Return the actors loaded in the trader.

*   **Return type:** list\[[Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)\]

#### strategies() → list\[[Strategy](#nautilus_trader.trading.strategy.Strategy)\]

Return the strategies loaded in the trader.

*   **Return type:** list\[[Strategy](#nautilus_trader.trading.Strategy)\]

#### exec\_algorithms() → list\[Any\]

Return the execution algorithms loaded in the trader.

*   **Return type:** list\[ExecAlgorithms\]

#### actor\_ids() → list\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)\]

Return the actor IDs loaded in the trader.

*   **Return type:** list\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)\]

#### strategy\_ids() → list\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)\]

Return the strategy IDs loaded in the trader.

*   **Return type:** list\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)\]

#### exec\_algorithm\_ids() → list\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)\]

Return the execution algorithm IDs loaded in the trader.

*   **Return type:** list\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId)\]

#### actor\_states() → dict\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId), str\]

Return the traders actor states.

*   **Return type:** dict\[[ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId), str\]

#### strategy\_states() → dict\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId), str\]

Return the traders strategy states.

*   **Return type:** dict\[[StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId), str\]

#### exec\_algorithm\_states() → dict\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId), str\]

Return the traders execution algorithm states.

*   **Return type:** dict\[[ExecAlgorithmId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ExecAlgorithmId), str\]

#### add\_actor(actor: [Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) → None

Add the given custom component to the trader.

*   **Parameters:** **actor** ([_Actor_](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)) – The actor to add and register.
*   **Raises:**
    *   **ValueError** – If actor.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If actor.id already exists in the trader.

#### add\_actors(actors: list\[[Actor](/docs/latest/api_reference/common#nautilus_trader.common.actor.Actor)\]) → None

Add the given actors to the trader.

*   **Parameters:** **actors** (_list_ \*\[\*_TradingStrategies_ _\]_) – The actors to add and register.
*   **Raises:** **ValueError** – If actors is `None` or empty.

#### add\_strategy(strategy: [Strategy](#nautilus_trader.trading.strategy.Strategy)) → None

Add the given trading strategy to the trader.

*   **Parameters:** **strategy** ([_Strategy_](#nautilus_trader.trading.Strategy)) – The trading strategy to add and register.
*   **Raises:**
    *   **ValueError** – If strategy.state is `RUNNING` or `DISPOSED`.
    *   **RuntimeError** – If strategy.id already exists in the trader.

#### add\_strategies(strategies: list\[[Strategy](#nautilus_trader.trading.strategy.Strategy)\]) → None

Add the given trading strategies to the trader.

*   **Parameters:** **strategies** (_list_ \*\[\*_TradingStrategies_ _\]_) – The trading strategies to add and register.
*   **Raises:** **ValueError** – If strategies is `None` or empty.

#### add\_exec\_algorithm(exec\_algorithm: Any) → None

Add the given execution algorithm to the trader.

*   **Parameters:** **exec\_algorithm** ([_ExecAlgorithm_](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm)) – The execution algorithm to add and register.
*   **Raises:**
    *   **KeyError** – If exec\_algorithm.id already exists in the trader.
    *   **ValueError** – If exec\_algorithm.state is `RUNNING` or `DISPOSED`.

#### add\_exec\_algorithms(exec\_algorithms: list\[Any\]) → None

Add the given execution algorithms to the trader.

*   **Parameters:** **exec\_algorithms** (_list_ _\[_[_ExecAlgorithm_](/docs/latest/api_reference/execution#nautilus_trader.execution.algorithm.ExecAlgorithm) _\]_) – The execution algorithms to add and register.
*   **Raises:** **ValueError** – If exec\_algorithms is `None` or empty.

#### start\_actor(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Start the actor with the given actor\_id.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The component ID to start.
*   **Raises:** **ValueError** – If an actor with the given actor\_id is not found.

#### start\_strategy(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Start the strategy with the given strategy\_id.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to start.
*   **Raises:** **ValueError** – If a strategy with the given strategy\_id is not found.

#### stop\_actor(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Stop the actor with the given actor\_id.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The actor ID to stop.
*   **Raises:** **ValueError** – If an actor with the given actor\_id is not found.

#### stop\_strategy(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Stop the strategy with the given strategy\_id.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to stop.
*   **Raises:** **ValueError** – If a strategy with the given strategy\_id is not found.

#### remove\_actor(actor\_id: [ComponentId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) → None

Remove the actor with the given actor\_id.

Will stop the actor first if state is `RUNNING`.

*   **Parameters:** **actor\_id** ([_ComponentId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.ComponentId)) – The actor ID to remove.
*   **Raises:** **ValueError** – If an actor with the given actor\_id is not found.

#### remove\_strategy(strategy\_id: [StrategyId](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) → None

Remove the strategy with the given strategy\_id.

Will stop the strategy first if state is `RUNNING`.

*   **Parameters:** **strategy\_id** ([_StrategyId_](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.StrategyId)) – The strategy ID to remove.
*   **Raises:** **ValueError** – If a strategy with the given strategy\_id is not found.

#### clear\_actors() → None

Dispose and clear all actors held by the trader.

*   **Raises:** **ValueError** – If state is `RUNNING`.

#### clear\_strategies() → None

Dispose and clear all strategies held by the trader.

*   **Raises:** **ValueError** – If state is `RUNNING`.

#### clear\_exec\_algorithms() → None

Dispose and clear all execution algorithms held by the trader.

*   **Raises:** **ValueError** – If state is `RUNNING`.

#### subscribe(topic: str, handler: Callable\[\[Any\], None\]) → None

Subscribe to the given message topic with the given callback handler.

*   **Parameters:**
    *   **topic** (_str_) – The topic for the subscription. May include wildcard glob patterns.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.

#### unsubscribe(topic: str, handler: Callable\[\[Any\], None\]) → None

Unsubscribe the given handler from the given message topic.

*   **Parameters:**
    *   **topic** (_str_ _,_ _optional_) – The topic to unsubscribe from. May include wildcard glob patterns.
    *   **handler** (_Callable_ _\[_ \*\[\*_Any_ _\]_ _,_ _None_ _\]_) – The handler for the subscription.

#### save() → None

Save all actor and strategy states to the cache.

#### load() → None

Load all actor and strategy states from the cache.

#### check\_residuals() → None

Check for residual open state such as open orders or open positions.

#### generate\_orders\_report() → DataFrame

Generate an orders report.

*   **Return type:** pd.DataFrame

#### generate\_order\_fills\_report() → DataFrame

Generate an order fills report.

*   **Return type:** pd.DataFrame

#### generate\_fills\_report() → DataFrame

Generate a fills report.

*   **Return type:** pd.DataFrame

#### generate\_positions\_report() → DataFrame

Generate a positions report.

*   **Return type:** pd.DataFrame

#### generate\_account\_report(venue: [Venue](/docs/latest/api_reference/model/identifiers#nautilus_trader.model.identifiers.Venue)) → DataFrame

Generate an account report.

*   **Return type:** pd.DataFrame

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

---

