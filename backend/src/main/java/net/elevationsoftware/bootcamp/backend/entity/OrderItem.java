package net.elevationsoftware.bootcamp.backend.entity;

import java.math.BigDecimal;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * One line of an order. The price is copied from the product at checkout,
 * so a later price change does not rewrite old orders.
 */
@Entity
@Table(name = "order_item")
@Getter
@Setter
@NoArgsConstructor
public class OrderItem {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(optional = false)
	@JoinColumn(name = "order_id")
	private StoreOrder order;

	@ManyToOne(optional = false)
	@JoinColumn(name = "product_id")
	private Product product;

	private int quantity;

	@Column(precision = 10, scale = 2)
	private BigDecimal price;

	public OrderItem(Product product, int quantity, BigDecimal price) {
		this.product = product;
		this.quantity = quantity;
		this.price = price;
	}

}
