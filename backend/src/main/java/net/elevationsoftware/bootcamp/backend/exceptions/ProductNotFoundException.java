package net.elevationsoftware.bootcamp.backend.exceptions;

public class ProductNotFoundException extends RuntimeException{

    public ProductNotFoundException(Long id){
        super("Product with " + id + " does not exsist");
    }

}
